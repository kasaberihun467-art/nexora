import { createContext, useContext, useRef, useState } from 'react';
import './App.css';

const DEMO_USERNAME = 'system admin';
const DEMO_PASSWORD = '123456789';
const EXPIRY_ALERT_DAYS = 30;
const LanguageContext = createContext('en');

const amharicTranslations = {
  'Smart business and inventory management': 'ብልጥ የንግድ እና የዕቃ ክምችት አስተዳደር',
  'Welcome to Erkab Store Main Branch': 'ወደ እርካብ መደብር ዋና ቅርንጫፍ እንኳን በደህና መጡ',
  'WELCOME BACK': 'እንኳን ደህና መጡ',
  'Sign in to your account': 'ወደ መለያዎ ይግቡ',
  'Enter your details below to access your workspace.': 'ወደ የስራ ቦታዎ ለመግባት ከታች ዝርዝሮችዎን ያስገቡ።',
  Username: 'የተጠቃሚ ስም',
  Password: 'የይለፍ ቃል',
  'Enter your username': 'የተጠቃሚ ስምዎን ያስገቡ',
  'Enter your password': 'የይለፍ ቃልዎን ያስገቡ',
  'Hide password': 'የይለፍ ቃሉን ደብቅ',
  'Show password': 'የይለፍ ቃሉን አሳይ',
  Hide: 'ደብቅ',
  Show: 'አሳይ',
  Login: 'ግባ',
  'Please enter both your username and password.': 'እባክዎ የተጠቃሚ ስምዎን እና የይለፍ ቃልዎን ያስገቡ።',
  'Invalid username or password.': 'የተጠቃሚ ስም ወይም የይለፍ ቃል ትክክል አይደለም።',
  'Your workspace, ready when you are': 'የስራ ቦታዎ ዝግጁ ነው',
  'A clearer way to work.': 'ለተሻለ የስራ አቀራረብ።',
  WORKSPACE: 'የስራ ቦታ',
  'Main navigation': 'ዋና ምናሌ',
  Overview: 'አጠቃላይ እይታ',
  'Sales (POS)': 'ሽያጭ (POS)',
  Credit: 'ብድር',
  Inventory: 'ዕቃ ክምችት',
  'Low stock': 'ዝቅተኛ ክምችት',
  Reports: 'ሪፖርቶች',
  Settings: 'ቅንብሮች',
  'ACTIVE BRANCH': 'ንቁ ቅርንጫፍ',
  'ACTIVE LOCATION': 'ንቁ ቦታ',
  'Main Branch': 'ዋና ቅርንጫፍ',
  'Log out': 'ውጣ',
  Dashboard: 'ዳሽቦርድ',
  'Business summary at a glance.': 'የንግድዎን ሁኔታ በአንድ እይታ።',
  'Create a sale from your current inventory.': 'ከአሁኑ የዕቃ ክምችት ሽያጭ ይፍጠሩ።',
  'Review unpaid balances and record customer payments.': 'ያልተከፈሉ ቀሪዎችን ይመልከቱ እና የደንበኛ ክፍያዎችን ይመዝግቡ።',
  'Manage stock levels across your product catalog.': 'በምርቶችዎ ውስጥ የዕቃ መጠንን ያስተዳድሩ።',
  'Review low-stock and near-expiry items.': 'ዝቅተኛ ክምችት እና ጊዜያቸው የሚያበቃ ዕቃዎችን ይመልከቱ።',
  'Review daily, weekly, and monthly sales and profit.': 'ዕለታዊ፣ ሳምንታዊ እና ወርሃዊ ሽያጭና ትርፍን ይመልከቱ።',
  'Configure your dashboard preferences.': 'የዳሽቦርድ ቅንብሮችዎን ያስተካክሉ።',
  'Filter dashboard data': 'የዳሽቦርድ መረጃን ያጣሩ',
  From: 'ከ',
  To: 'እስከ',
  'Start date': 'የመጀመሪያ ቀን',
  'End date': 'የመጨረሻ ቀን',
  'Clear filters': 'ማጣሪያዎችን አጽዳ',
  'Start date must be on or before the end date.': 'የመጀመሪያ ቀን ከመጨረሻ ቀን በፊት ወይም እኩል መሆን አለበት።',
  "Today's sales": 'የዛሬ ሽያጭ',
  'Sales before tax today': 'የዛሬ ሽያጭ ከታክስ በፊት',
  'Total stock value': 'ጠቅላላ የክምችት ዋጋ',
  'Current inventory at cost': 'የአሁኑ ክምችት በግዢ ዋጋ',
  'Low stock items': 'ዝቅተኛ ክምችት ያላቸው ዕቃዎች',
  'Under 5 units': 'ከ5 ክፍሎች በታች',
  'Total customer credit': 'ጠቅላላ የደንበኛ ብድር',
  'Outstanding customer balances': 'ያልተከፈሉ የደንበኛ ቀሪዎች',
  'Business summary': 'የንግድ ማጠቃለያ',
  'Inventory alerts': 'የክምችት ማስጠንቀቂያዎች',
  'Low stock under 5 units and items expiring within 30 days.': 'ከ5 ክፍሎች በታች ያሉ ዕቃዎች እና በ30 ቀናት ውስጥ ጊዜያቸው የሚያበቃ ዕቃዎች።',
  'View all': 'ሁሉንም ይመልከቱ',
  'No low-stock or expiry alerts.': 'ዝቅተኛ ክምችት ወይም የጊዜ ማብቂያ ማስጠንቀቂያ የለም።',
  'Catalog items': 'በካታሎግ ያሉ ዕቃዎች',
  'Items currently registered': 'አሁን የተመዘገቡ ዕቃዎች',
  'Units in stock': 'በክምችት ያሉ ክፍሎች',
  'Across all catalog items': 'በሁሉም የካታሎግ ዕቃዎች',
  'Inventory at cost': 'ክምችት በግዢ ዋጋ',
  'Based on unit cost and stock': 'በአንድ ክፍል ዋጋ እና ክምችት ላይ የተመሰረተ',
  'Stock alerts': 'የክምችት ማስጠንቀቂያዎች',
  'Edit item': 'ዕቃ አርትዕ',
  'Add a new item': 'አዲስ ዕቃ ጨምር',
  'Enter item identification, classification, tax, and pricing details.': 'የዕቃ መለያ፣ ምድብ፣ ታክስ እና የዋጋ ዝርዝሮችን ያስገቡ።',
  'Editing item': 'ዕቃ በማርትዕ ላይ',
  'New item': 'አዲስ ዕቃ',
  'Item code': 'የዕቃ ኮድ',
  'Item name': 'የዕቃ ስም',
  'Local code': 'የአካባቢ ኮድ',
  'International code': 'ዓለም አቀፍ ኮድ',
  'Expiry date': 'የማብቂያ ቀን',
  'Base unit of measure': 'መሰረታዊ መለኪያ',
  Category: 'ምድብ',
  'Tax (%)': 'ታክስ (%)',
  'Stock on hand': 'ያለ ክምችት',
  'Opening stock': 'የመነሻ ክምችት',
  'Cost per': 'የአንዱ ወጪ',
  'Retail price per': 'የችርቻሮ ዋጋ በ',
  'Wholesale price per': 'የጅምላ ዋጋ በ',
  'Base unit stays fixed after stock is recorded.': 'ክምችት ከተመዘገበ በኋላ መሰረታዊ መለኪያ አይቀየርም።',
  'Multiple units': 'ብዙ መለኪያዎች',
  'Define how larger or alternate units convert to the base unit.': 'ተጨማሪ መለኪያዎች ወደ መሰረታዊው እንዴት እንደሚቀየሩ ይግለጹ።',
  'Add unit': 'መለኪያ ጨምር',
  'Alternative unit': 'ተለዋጭ መለኪያ',
  'Base units per': 'መሰረታዊ መለኪያዎች በ',
  'Retail price': 'የችርቻሮ ዋጋ',
  'Wholesale price': 'የጅምላ ዋጋ',
  Remove: 'አስወግድ',
  New: 'አዲስ',
  'Save changes': 'ለውጦችን አስቀምጥ',
  'Save item': 'ዕቃውን አስቀምጥ',
  'Item catalog': 'የዕቃ ካታሎግ',
  'Saved items with codes, tax, and ETB pricing.': 'ኮድ፣ ታክስ እና የETB ዋጋ ያላቸው የተቀመጡ ዕቃዎች።',
  'Item code / name': 'የዕቃ ኮድ / ስም',
  Alert: 'ማስጠንቀቂያ',
  'Base UOM': 'መሰረታዊ መለኪያ',
  'Unit conversions': 'የመለኪያ ልወጣዎች',
  Tax: 'ታክስ',
  Cost: 'ወጪ',
  'Base retail price': 'መሰረታዊ የችርቻሮ ዋጋ',
  'Base wholesale price': 'መሰረታዊ የጅምላ ዋጋ',
  Stock: 'ክምችት',
  Action: 'ተግባር',
  Edit: 'አርትዕ',
  'Enter item name': 'የዕቃ ስም ያስገቡ',
  'Enter local code': 'የአካባቢ ኮድ ያስገቡ',
  'Enter barcode or international code': 'ባርኮድ ወይም ዓለም አቀፍ ኮድ ያስገቡ',
  'Choose or enter a category': 'ምድብ ይምረጡ ወይም ያስገቡ',
  'Stock is tracked in': 'ክምችት የሚከታተለው በ',
  conversion: 'ልወጣ',
  'expiry alerts': 'የማብቂያ ማስጠንቀቂያዎች',
  'under 5': 'ከ5 በታች',
  'Pieces (pcs)': 'ቁርጥራጮች (pcs)',
  Pack: 'ጥቅል',
  Box: 'ሳጥን',
  Carton: 'ካርቶን',
  Set: 'ስብስብ',
  'Kilogram (kg)': 'ኪሎግራም (kg)',
  'Gram (g)': 'ግራም (g)',
  'Liter (L)': 'ሊትር (L)',
  'Milliliter (ml)': 'ሚሊ ሊትር (ml)',
  Jar: 'ማሰሮ',
  'No items match these filters.': 'ከእነዚህ ማጣሪያዎች ጋር የሚዛመድ ዕቃ የለም።',
  'All available units have been added.': 'ሁሉም የሚገኙ መለኪያዎች ተጨምረዋል።',
  'An item with this item code already exists.': 'በዚህ ኮድ የተመዘገበ ዕቃ አስቀድሞ አለ።',
  'Each unit conversion must use a different unit.': 'እያንዳንዱ የመለኪያ ልወጣ የተለየ መለኪያ መጠቀም አለበት።',
  'Enter a conversion factor greater than zero for every added unit.': 'ለእያንዳንዱ ተጨማሪ መለኪያ ከዜሮ በላይ የልወጣ መጠን ያስገቡ።',
  'Enter valid retail and wholesale prices for every added unit.': 'ለእያንዳንዱ ተጨማሪ መለኪያ ትክክለኛ የችርቻሮ እና የጅምላ ዋጋዎችን ያስገቡ።',
  'Build sale': 'ሽያጭ ይፍጠሩ',
  'Select an inventory item, selling unit, and price tier.': 'የክምችት ዕቃ፣ የሽያጭ መለኪያ እና የዋጋ ደረጃ ይምረጡ።',
  'No stock available for sale': 'ለሽያጭ የሚገኝ ክምችት የለም',
  'Add an inventory item or update stock before creating a sale.': 'ሽያጭ ከመፍጠርዎ በፊት ዕቃ ይጨምሩ ወይም ክምችት ያዘምኑ።',
  'Go to Inventory': 'ወደ ክምችት ይሂዱ',
  'Inventory item': 'የክምችት ዕቃ',
  'Select an item': 'ዕቃ ይምረጡ',
  'Selling unit': 'የሽያጭ መለኪያ',
  'Price type': 'የዋጋ አይነት',
  Retail: 'ችርቻሮ',
  Wholesale: 'ጅምላ',
  Quantity: 'ብዛት',
  'Unit price': 'የአንድ መለኪያ ዋጋ',
  'Available stock:': 'ያለ ክምችት:',
  available: 'ይገኛል',
  'Add to cart': 'ወደ ጋሪ ጨምር',
  'Current sale': 'የአሁኑ ሽያጭ',
  'line item': 'የዕቃ መስመር',
  'line items': 'የዕቃ መስመሮች',
  Item: 'ዕቃ',
  'Price type / unit': 'የዋጋ አይነት / መለኪያ',
  Qty: 'ብዛት',
  Total: 'ጠቅላላ',
  'Add items to start a sale.': 'ሽያጭ ለመጀመር ዕቃዎችን ይጨምሩ።',
  Subtotal: 'ንዑስ ድምር',
  'Total due': 'የሚከፈል ጠቅላላ',
  Payment: 'ክፍያ',
  'Choose how this sale is being paid.': 'ይህ ሽያጭ እንዴት እንደሚከፈል ይምረጡ።',
  'Payment method': 'የክፍያ ዘዴ',
  Cash: 'ጥሬ ገንዘብ',
  Telebirr: 'ቴሌብር',
  'Bank transfer': 'የባንክ ዝውውር',
  'Customer name': 'የደንበኛ ስም',
  'Complete sale': 'ሽያጩን አጠናቅቅ',
  'Select an inventory item and unit first.': 'መጀመሪያ የክምችት ዕቃ እና መለኪያ ይምረጡ።',
  'Enter a valid quantity and confirm this unit has a valid price.': 'ትክክለኛ ብዛት ያስገቡ እና የመለኪያው ዋጋ ትክክል መሆኑን ያረጋግጡ።',
  'Cart quantity must be greater than zero.': 'የጋሪ ብዛት ከዜሮ በላይ መሆን አለበት።',
  'Add at least one item before completing a sale.': 'ሽያጩን ከማጠናቀቅዎ በፊት ቢያንስ አንድ ዕቃ ይጨምሩ።',
  'Enter the customer name for a credit sale.': 'ለብድር ሽያጭ የደንበኛውን ስም ያስገቡ።',
  'Enter customer name': 'የደንበኛውን ስም ያስገቡ',
  'Not enough': 'በቂ የለም',
  'in stock. Available:': 'በክምችት ውስጥ። የሚገኘው:',
  'Not enough stock for': 'ለዚህ በቂ ክምችት የለም:',
  'items available': 'ዕቃዎች ይገኛሉ',
  'Quantity of': 'የዚህ ብዛት',
  'Sale completed. Receipt': 'ሽያጩ ተጠናቋል። ደረሰኝ',
  'is ready.': 'ዝግጁ ነው።',
  'Printable receipt': 'ሊታተም የሚችል ደረሰኝ',
  'Sales receipt': 'የሽያጭ ደረሰኝ',
  Receipt: 'ደረሰኝ',
  'Thank you for shopping with us.': 'ስለገዙን እናመሰግናለን።',
  'Print receipt': 'ደረሰኙን አትም',
  'payment recorded for': 'ክፍያ ለ',
  'Record payment for': 'ክፍያ መዝግብ ለ',
  Balance: 'ቀሪ',
  Search: 'ፈልግ',
  'e.g. Delivery cost': 'ለምሳሌ የማጓጓዣ ወጪ',
  'Unpaid customer balances': 'ያልተከፈሉ የደንበኛ ቀሪዎች',
  'Credit sales grouped by customer, with current outstanding amounts.': 'በደንበኛ የተደራጁ የብድር ሽያጮች እና ያልተከፈሉ ቀሪዎች።',
  Customer: 'ደንበኛ',
  'Unpaid invoices': 'ያልተከፈሉ ደረሰኞች',
  'Balance due': 'የሚከፈል ቀሪ',
  'Record payment': 'ክፍያ መዝግብ',
  'No customers have unpaid credit balances.': 'ያልተከፈለ የብድር ቀሪ ያለባቸው ደንበኞች የሉም።',
  'Record a payment': 'ክፍያ መዝግብ',
  Close: 'ዝጋ',
  'Payment amount (ETB)': 'የክፍያ መጠን (ETB)',
  'Save payment': 'ክፍያውን አስቀምጥ',
  'Recent credit payments': 'የቅርብ ጊዜ የብድር ክፍያዎች',
  'Payments recorded against customer balances.': 'ከደንበኛ ቀሪዎች ጋር የተያያዙ የተመዘገቡ ክፍያዎች።',
  Date: 'ቀን',
  Reference: 'ማጣቀሻ',
  Method: 'ዘዴ',
  Amount: 'መጠን',
  'Enter a payment amount greater than zero.': 'ከዜሮ በላይ የሆነ የክፍያ መጠን ያስገቡ።',
  'This customer has no outstanding credit balance.': 'ይህ ደንበኛ ያልተከፈለ የብድር ቀሪ የለውም።',
  'Sales and profit summary': 'የሽያጭ እና ትርፍ ማጠቃለያ',
  'Sales exclude tax. Expenses include item cost at sale and recorded expenses.': 'ሽያጭ ታክስን አያካትትም። ወጪዎች የዕቃ ዋጋን እና የተመዘገቡ ወጪዎችን ያካትታሉ።',
  'Export CSV': 'CSV ላክ',
  'Print report': 'ሪፖርቱን አትም',
  'Sales and profit report': 'የሽያጭ እና ትርፍ ሪፖርት',
  Generated: 'የተዘጋጀው',
  'Amounts in ETB': 'መጠኖች በETB',
  Period: 'ወቅት',
  'Date range': 'የቀን ክልል',
  Sales: 'ሽያጭ',
  'Cost of goods': 'የዕቃ ወጪ',
  'Other expenses': 'ሌሎች ወጪዎች',
  'Total expenses': 'ጠቅላላ ወጪዎች',
  'Net profit': 'ንጹህ ትርፍ',
  Daily: 'ዕለታዊ',
  Weekly: 'ሳምንታዊ',
  Monthly: 'ወርሃዊ',
  'Record an expense': 'ወጪ መዝግብ',
  'Add operating expenses to daily, weekly, and monthly reports.': 'የአሰራር ወጪዎችን ወደ ዕለታዊ፣ ሳምንታዊ እና ወርሃዊ ሪፖርቶች ይጨምሩ።',
  Description: 'መግለጫ',
  'Expense date': 'የወጪ ቀን',
  'Save expense': 'ወጪውን አስቀምጥ',
  'Recorded expenses': 'የተመዘገቡ ወጪዎች',
  'Operating expenses added to the report totals.': 'ወደ ሪፖርት ጠቅላላ የተጨመሩ የአሰራር ወጪዎች።',
  'Enter a description, valid amount, and date for the expense.': 'ለወጪው መግለጫ፣ ትክክለኛ መጠን እና ቀን ያስገቡ።',
  'Expense recorded.': 'ወጪው ተመዝግቧል።',
  'Low stock and expiry alerts': 'ዝቅተኛ ክምችት እና የማብቂያ ማስጠንቀቂያዎች',
  'Items under 5 units or expiring within the next 30 days.': 'ከ5 ክፍሎች በታች ያሉ ወይም በሚቀጥሉት 30 ቀናት የሚያበቁ ዕቃዎች።',
  Product: 'ምርት',
  SKU: 'SKU',
  'On hand': 'ያለ መጠን',
  Status: 'ሁኔታ',
  'Store preferences': 'የመደብር ምርጫዎች',
  'Manage your local dashboard settings': 'የዳሽቦርድ ቅንብሮችዎን ያስተዳድሩ',
  'Email notifications': 'የኢሜይል ማሳወቂያዎች',
  'Receive a summary of daily store activity.': 'የዕለታዊ የመደብር እንቅስቃሴ ማጠቃለያ ይቀበሉ።',
  'Low stock alerts': 'ዝቅተኛ ክምችት ማስጠንቀቂያዎች',
  'Highlight products that need to be reordered.': 'እንደገና ማዘዝ የሚያስፈልጋቸውን ምርቶች አጉልተው ያሳዩ።',
  'Settings are stored in this demo interface only.': 'ቅንብሮች በዚህ የሙከራ በይነገጽ ውስጥ ብቻ ይቀመጣሉ።',
  records: 'መዝገቦች',
  items: 'ዕቃዎች',
  customers: 'ደንበኞች',
  alerts: 'ማስጠንቀቂያዎች',
  'No matching records found.': 'የሚዛመዱ መዝገቦች አልተገኙም።',
  'Base unit only': 'መሰረታዊ መለኪያ ብቻ',
  'Out of stock': 'ከክምችት ውጭ',
  'In stock': 'በክምችት ውስጥ',
  'Near expiry': 'ጊዜው ሊያበቃ ተቃርቧል',
  Expired: 'ጊዜው አልፏል',
  'Switch language to Amharic': 'ወደ አማርኛ ቀይር',
  'Switch language to English': 'ወደ እንግሊዝኛ ቀይር',
};

function translate(language, text) {
  if (language !== 'am') {
    return text;
  }

  if (amharicTranslations[text]) {
    return amharicTranslations[text];
  }

  const patterns = [
    [/^Editing (.+)$/, (_, name) => `በማርትዕ ላይ: ${name}`],
    [/^(.+) saved to the item catalog\.$/, (_, name) => `${name} ወደ የዕቃ ካታሎግ ተቀምጧል።`],
    [/^Not enough (.+) in stock\. Available: (.+)\.$/, (_, unit, count) => `በክምችት ውስጥ በቂ ${unit} የለም። የሚገኘው: ${count}።`],
    [/^Not enough stock for (.+)\.$/, (_, name) => `ለ${name} በቂ ክምችት የለም።`],
    [/^Invalid quantity for (.+)\.$/, (_, name) => `ለ${name} የገባው ብዛት ትክክል አይደለም።`],
    [/^Insufficient stock for (.+)\. Update the cart and try again\.$/, (_, name) => `ለ${name} በቂ ክምችት የለም። ጋሪውን አዘምነው እንደገና ይሞክሩ።`],
    [/^Payment cannot exceed the outstanding balance of (.+)\.$/, (_, amount) => `ክፍያው ከቀሪ ሂሳቡ ${amount} መብለጥ አይችልም።`],
    [/^Sale completed\. Receipt (.+) is ready\.$/, (_, receipt) => `ሽያጩ ተጠናቋል። ደረሰኝ ${receipt} ዝግጁ ነው።`],
    [/^(\d+) records$/, (_, count) => `${count} መዝገቦች`],
    [/^(\d+) items$/, (_, count) => `${count} ዕቃዎች`],
    [/^(\d+) customers$/, (_, count) => `${count} ደንበኞች`],
  ];

  for (const [pattern, formatter] of patterns) {
    const match = text.match(pattern);
    if (match) {
      return formatter(...match);
    }
  }

  return text;
}

function useTranslation() {
  const language = useContext(LanguageContext);
  return (text) => translate(language, text);
}

function LanguageToggle({ language, onToggle }) {
  return (
    <button
      className="language-toggle"
      type="button"
      onClick={onToggle}
      aria-label={translate(language, language === 'en' ? 'Switch language to Amharic' : 'Switch language to English')}
      aria-pressed={language === 'am'}
    >
      <span className={language === 'en' ? 'language-choice-active' : ''}>English</span>
      <span aria-hidden="true">/</span>
      <span className={language === 'am' ? 'language-choice-active' : ''}>አማርኛ</span>
    </button>
  );
}

function dateDaysAgo(daysAgo) {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function dateDaysFromNow(daysFromNow) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatDate(dateValue, time = '') {
  const [year, month, day] = dateValue.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const label = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
  return time ? `${label}, ${time}` : label;
}

function formatETB(amount) {
  return `ETB ${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function getInventoryAlert(item) {
  const reasons = [];
  const stock = Number(item.stock) || 0;
  if (stock < 5) {
    reasons.push(stock === 0 ? 'Out of stock' : 'Low stock');
  }

  if (stock > 0 && item.expiryDate) {
    const today = dateDaysAgo(0);
    if (item.expiryDate < today) {
      reasons.push('Expired');
    } else if (item.expiryDate <= dateDaysFromNow(EXPIRY_ALERT_DAYS)) {
      reasons.push('Near expiry');
    }
  }

  return { isAlert: reasons.length > 0, reasons };
}

function formatItemUnits(item, language = 'en') {
  const conversions = (item.units || [])
    .filter((unit) => unit.name !== item.uom)
    .map((unit) =>
      `1 ${unit.name} = ${unit.factor} ${item.uom} · ${translate(language, 'Retail')} ${formatETB(unit.retailPrice)} · ${translate(language, 'Wholesale')} ${formatETB(unit.wholesalePrice)}`,
    );
  return conversions.length ? conversions.join(', ') : translate(language, 'Base unit only');
}

function filterByDate(rows, dateFrom, dateTo) {
  if (dateFrom && dateTo && dateFrom > dateTo) {
    return [];
  }

  return rows.filter((row) =>
    (!dateFrom || row.dateValue >= dateFrom) && (!dateTo || row.dateValue <= dateTo),
  );
}

const dashboardNavigation = [
  { id: 'overview', label: 'Overview', icon: 'O' },
  { id: 'sales', label: 'Sales (POS)', icon: 'S' },
  { id: 'credit', label: 'Credit', icon: 'C' },
  { id: 'inventory', label: 'Inventory', icon: 'I' },
  { id: 'low-stock', label: 'Low stock', icon: '!' },
  { id: 'reports', label: 'Reports', icon: 'R' },
  { id: 'settings', label: 'Settings', icon: '⚙' },
];

const unitOptions = [
  { value: 'pcs', label: 'Pieces (pcs)' },
  { value: 'pack', label: 'Pack' },
  { value: 'box', label: 'Box' },
  { value: 'carton', label: 'Carton' },
  { value: 'set', label: 'Set' },
  { value: 'kg', label: 'Kilogram (kg)' },
  { value: 'g', label: 'Gram (g)' },
  { value: 'l', label: 'Liter (L)' },
  { value: 'ml', label: 'Milliliter (ml)' },
  { value: 'jar', label: 'Jar' },
];

function MetricGrid({ items }) {
  const t = useTranslation();
  return (
    <section className="dashboard-stats" aria-label={t('Business summary')}>
      {items.map((item) => (
        <article className={`stat-card ${item.alert ? 'stat-card-alert' : ''}`} key={item.label}>
          <div className="stat-label">
            <span className={`metric-icon ${item.icon === 'ETB' ? 'metric-icon-currency' : ''}`} aria-hidden="true">{item.icon}</span>
            <p>{t(item.label)}</p>
          </div>
          <strong>{item.value}</strong>
          <span>{t(item.note)}</span>
        </article>
      ))}
    </section>
  );
}

function DataTable({ title, description, columns, rows, searchTerm = '', dateFrom = '', dateTo = '' }) {
  const t = useTranslation();
  const filteredRows = filterByDate(rows, dateFrom, dateTo).filter((row) =>
    Object.values(row).some((value) =>
      String(value).toLowerCase().includes(searchTerm.toLowerCase()),
    ),
  );

  return (
    <section className="data-panel" aria-label={t(title)}>
      <div className="panel-heading">
        <div>
          <h2>{t(title)}</h2>
          <p>{t(description)}</p>
        </div>
        <span className="panel-count">{filteredRows.length} {t('records')}</span>
      </div>
      <div className="inventory-table-wrap">
        <table className="inventory-table">
          <thead>
            <tr>
              {columns.map((column) => <th key={column.key} scope="col">{t(column.label)}</th>)}
            </tr>
          </thead>
          <tbody>
            {filteredRows.map((row) => (
              <tr className={row.alert ? 'inventory-alert-row' : ''} key={row.id || row.sku || row.order || row.email || row.name}>
                {columns.map((column) => (
                  <td key={column.key}>
                    {column.type === 'status'
                      ? <span className={`table-status ${row[column.key].toLowerCase().replaceAll(' ', '-')}`}>{t(row[column.key])}</span>
                      : column.format === 'currency'
                        ? formatETB(row[column.key])
                      : column.key === 'alert'
                        ? String(row[column.key]).split(' · ').map((reason) => t(reason)).join(' · ')
                        : column.key === 'paymentMethodLabel'
                          ? t(row[column.key])
                        : row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
            {filteredRows.length === 0 && (
              <tr>
                <td className="empty-table" colSpan={columns.length}>{t('No matching records found.')}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function createEmptyItem() {
  return {
    code: '',
    name: '',
    localCode: '',
    internationalCode: '',
    expiryDate: '',
    uom: 'pcs',
    category: '',
    tax: '0',
    cost: '',
    price: '',
    wholesalePrice: '',
    stock: '0',
    units: [],
  };
}

function ItemManagement({ items, onSaveItem, searchTerm, dateFrom, dateTo }) {
  const t = useTranslation();
  const language = useContext(LanguageContext);
  const formRef = useRef(null);
  const [draft, setDraft] = useState(createEmptyItem);
  const [editingCode, setEditingCode] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [messageType, setMessageType] = useState('success');
  const stockUnits = items.reduce((total, item) => total + item.stock, 0);
  const inventoryCost = items.reduce((total, item) => total + item.stock * item.cost, 0);
  const lowStockCount = items.filter((item) => item.stock < 5).length;
  const expiryAlertCount = items.filter((item) =>
    item.stock > 0 && item.expiryDate && getInventoryAlert(item).reasons.some((reason) =>
      reason === 'Expired' || reason === 'Near expiry',
    ),
  ).length;
  const alertCount = items.filter((item) => getInventoryAlert(item).isAlert).length;
  const visibleItems = filterByDate(items, dateFrom, dateTo).filter((item) =>
    [
      item.code,
      item.name,
      item.localCode,
      item.internationalCode,
      item.expiryDate,
      item.uom,
      item.category,
      item.tax,
      item.cost,
      item.price,
      item.wholesalePrice,
      item.stock,
      formatItemUnits(item, language),
      getInventoryAlert(item).reasons.join(' '),
    ].some((value) =>
      String(value).toLowerCase().includes(searchTerm.toLowerCase()),
    ),
  );

  function updateDraft(field, value) {
    setDraft((current) => ({ ...current, [field]: value }));
    setFormMessage('');
  }

  function addUnitConversion() {
    const availableUnit = unitOptions.find((option) =>
      option.value !== draft.uom && !draft.units.some((unit) => unit.name === option.value),
    );

    if (!availableUnit) {
      setFormMessage('All available units have been added.');
      setMessageType('error');
      return;
    }

    setDraft((current) => ({
      ...current,
      units: [...current.units, { name: availableUnit.value, factor: '', retailPrice: '', wholesalePrice: '' }],
    }));
    setFormMessage('');
  }

  function updateUnitConversion(index, field, value) {
    setDraft((current) => ({
      ...current,
      units: current.units.map((unit, unitIndex) =>
        unitIndex === index ? { ...unit, [field]: value } : unit,
      ),
    }));
    setFormMessage('');
  }

  function removeUnitConversion(index) {
    setDraft((current) => ({
      ...current,
      units: current.units.filter((_, unitIndex) => unitIndex !== index),
    }));
    setFormMessage('');
  }

  function handleNew() {
    setDraft(createEmptyItem());
    setEditingCode('');
    setFormMessage('');
  }

  function handleEdit(item) {
    setDraft({
      code: item.code,
      name: item.name,
      localCode: item.localCode,
      internationalCode: item.internationalCode,
      expiryDate: item.expiryDate || '',
      uom: item.uom,
      category: item.category,
      tax: String(item.tax),
      cost: String(item.cost),
      price: String(item.price),
      wholesalePrice: String(item.wholesalePrice ?? ''),
      stock: String(item.stock),
      units: (item.units || [])
        .filter((unit) => unit.name !== item.uom)
        .map((unit) => ({
          name: unit.name,
          factor: String(unit.factor),
          retailPrice: String(unit.retailPrice ?? ''),
          wholesalePrice: String(unit.wholesalePrice ?? ''),
        })),
    });
    setEditingCode(item.code);
    setFormMessage(`Editing ${item.name}`);
    setMessageType('success');
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const code = draft.code.trim();
    const name = draft.name.trim();

    if (items.some((item) => item.code.toLowerCase() === code.toLowerCase() && item.code !== editingCode)) {
      setFormMessage('An item with this item code already exists.');
      setMessageType('error');
      return;
    }

    const unitNames = new Set([draft.uom]);
    for (const unit of draft.units) {
      if (unitNames.has(unit.name)) {
        setFormMessage('Each unit conversion must use a different unit.');
        setMessageType('error');
        return;
      }

      if (!Number.isFinite(Number(unit.factor)) || Number(unit.factor) <= 0) {
        setFormMessage('Enter a conversion factor greater than zero for every added unit.');
        setMessageType('error');
        return;
      }

      if (!Number.isFinite(Number(unit.retailPrice)) || Number(unit.retailPrice) < 0
        || !Number.isFinite(Number(unit.wholesalePrice)) || Number(unit.wholesalePrice) < 0) {
        setFormMessage('Enter valid retail and wholesale prices for every added unit.');
        setMessageType('error');
        return;
      }

      unitNames.add(unit.name);
    }

    const existingItem = items.find((item) => item.code === editingCode);
    const stock = Number(draft.stock);
    const savedItem = {
      ...existingItem,
      code,
      sku: code,
      name,
      localCode: draft.localCode.trim(),
      internationalCode: draft.internationalCode.trim(),
      expiryDate: draft.expiryDate,
      uom: draft.uom,
      category: draft.category.trim(),
      tax: Number(draft.tax),
      cost: Number(draft.cost),
      price: Number(draft.price),
      wholesalePrice: Number(draft.wholesalePrice),
      stock,
      units: [
        { name: draft.uom, factor: 1, retailPrice: Number(draft.price), wholesalePrice: Number(draft.wholesalePrice) },
        ...draft.units.map((unit) => ({
          name: unit.name,
          factor: Number(unit.factor),
          retailPrice: Number(unit.retailPrice),
          wholesalePrice: Number(unit.wholesalePrice),
        })),
      ],
      status: stock === 0 ? 'Out of stock' : stock < 5 ? 'Low stock' : 'In stock',
      dateValue: dateDaysAgo(0),
      dateLabel: formatDate(dateDaysAgo(0)),
    };

    onSaveItem(savedItem, editingCode);
    setDraft({
      code: savedItem.code,
      name: savedItem.name,
      localCode: savedItem.localCode,
      internationalCode: savedItem.internationalCode,
      expiryDate: savedItem.expiryDate,
      uom: savedItem.uom,
      category: savedItem.category,
      tax: String(savedItem.tax),
      cost: String(savedItem.cost),
      price: String(savedItem.price),
      wholesalePrice: String(savedItem.wholesalePrice),
      stock: String(savedItem.stock),
      units: savedItem.units
        .filter((unit) => unit.name !== savedItem.uom)
        .map((unit) => ({
          name: unit.name,
          factor: String(unit.factor),
          retailPrice: String(unit.retailPrice),
          wholesalePrice: String(unit.wholesalePrice),
        })),
    });
    setEditingCode(savedItem.code);
    setFormMessage(`${savedItem.name} saved to the item catalog.`);
    setMessageType('success');
  }

  return (
    <>
      <MetricGrid items={[
        { label: 'Catalog items', value: String(items.length), note: 'Items currently registered', icon: 'I' },
        { label: 'Units in stock', value: stockUnits.toLocaleString('en-US'), note: 'Across all catalog items', icon: 'U' },
        { label: 'Inventory at cost', value: formatETB(inventoryCost), note: 'Based on unit cost and stock', icon: 'ETB' },
        { label: 'Stock alerts', value: String(alertCount), note: `${lowStockCount} ${t('under 5')} · ${expiryAlertCount} ${t('expiry alerts')}`, icon: '!', alert: alertCount > 0 },
      ]} />

      <section className="data-panel item-form-panel" aria-labelledby="item-form-title" ref={formRef}>
        <div className="panel-heading">
          <div>
            <h2 id="item-form-title">{t(editingCode ? 'Edit item' : 'Add a new item')}</h2>
            <p>{t('Enter item identification, classification, tax, and pricing details.')}</p>
          </div>
          <span className="panel-count">{t(editingCode ? 'Editing item' : 'New item')}</span>
        </div>

        <form className="item-form" onSubmit={handleSubmit}>
          <div className="item-fields-grid">
            <label className="item-field">
              <span>{t('Item code')} <b>*</b></span>
              <input autoComplete="off" required value={draft.code} onChange={(event) => updateDraft('code', event.target.value)} placeholder="e.g. ITM-1001" />
            </label>
            <label className="item-field">
              <span>{t('Item name')} <b>*</b></span>
              <input required value={draft.name} onChange={(event) => updateDraft('name', event.target.value)} placeholder={t('Enter item name')} />
            </label>
            <label className="item-field">
              <span>{t('Local code')}</span>
              <input value={draft.localCode} onChange={(event) => updateDraft('localCode', event.target.value)} placeholder={t('Enter local code')} />
            </label>
            <label className="item-field">
              <span>{t('International code')}</span>
              <input value={draft.internationalCode} onChange={(event) => updateDraft('internationalCode', event.target.value)} placeholder={t('Enter barcode or international code')} />
            </label>
            <label className="item-field">
              <span>{t('Expiry date')}</span>
              <input type="date" value={draft.expiryDate} onChange={(event) => updateDraft('expiryDate', event.target.value)} />
            </label>
            <label className="item-field">
              <span>{t('Base unit of measure')} <b>*</b></span>
              <select required disabled={Boolean(editingCode)} value={draft.uom} onChange={(event) => updateDraft('uom', event.target.value)}>
                {unitOptions.map((unit) => <option value={unit.value} key={unit.value}>{t(unit.label)}</option>)}
              </select>
              {editingCode && <small className="item-field-hint">{t('Base unit stays fixed after stock is recorded.')}</small>}
            </label>
            <label className="item-field">
              <span>{t('Category')} <b>*</b></span>
              <input required list="item-categories" value={draft.category} onChange={(event) => updateDraft('category', event.target.value)} placeholder={t('Choose or enter a category')} />
              <datalist id="item-categories">
                <option value="Beverages" />
                <option value="Groceries" />
                <option value="Home & Living" />
                <option value="Accessories" />
              </datalist>
            </label>
            <label className="item-field">
              <span>{t('Tax (%)')} <b>*</b></span>
              <input required type="number" min="0" max="100" step="0.01" value={draft.tax} onChange={(event) => updateDraft('tax', event.target.value)} placeholder="0" />
            </label>
            <label className="item-field">
              <span>{t(editingCode ? 'Stock on hand' : 'Opening stock')} ({draft.uom}) <b>*</b></span>
              <input required type="number" min="0" step="1" value={draft.stock} onChange={(event) => updateDraft('stock', event.target.value)} placeholder="0" />
            </label>
            <label className="item-field">
              <span>{t('Cost per')} {draft.uom} (ETB) <b>*</b></span>
              <input required type="number" min="0" step="0.01" value={draft.cost} onChange={(event) => updateDraft('cost', event.target.value)} placeholder="0.00" />
            </label>
            <label className="item-field">
              <span>{t('Retail price per')} {draft.uom} (ETB) <b>*</b></span>
              <input required type="number" min="0" step="0.01" value={draft.price} onChange={(event) => updateDraft('price', event.target.value)} placeholder="0.00" />
            </label>
            <label className="item-field">
              <span>{t('Wholesale price per')} {draft.uom} (ETB) <b>*</b></span>
              <input required type="number" min="0" step="0.01" value={draft.wholesalePrice} onChange={(event) => updateDraft('wholesalePrice', event.target.value)} placeholder="0.00" />
            </label>
          </div>

          <section className="unit-conversions" aria-labelledby="unit-conversions-title">
            <div className="unit-conversions-heading">
              <div>
                <h3 id="unit-conversions-title">{t('Multiple units')}</h3>
                <p>{t('Define how larger or alternate units convert to the base unit.')}</p>
              </div>
              <button className="secondary-button" type="button" onClick={addUnitConversion}>{t('Add unit')}</button>
            </div>
            <div className="base-unit-note">{t('Stock is tracked in')} <strong>{draft.uom}</strong>; 1 {draft.uom} = 1 {draft.uom}.</div>
            {draft.units.length > 0 && (
              <div className="unit-conversion-list">
                {draft.units.map((unit, index) => (
                  <div className="unit-conversion-row" key={`unit-${index}`}>
                    <label className="item-field">
                      <span>{t('Alternative unit')}</span>
                      <select value={unit.name} onChange={(event) => updateUnitConversion(index, 'name', event.target.value)}>
                        {unitOptions
                          .filter((option) => option.value === unit.name
                            || (option.value !== draft.uom
                              && !draft.units.some((other, otherIndex) => otherIndex !== index && other.name === option.value)))
                          .map((option) => <option value={option.value} key={option.value}>{t(option.label)}</option>)}
                      </select>
                    </label>
                    <label className="item-field">
                      <span>{t('Base units per')} {unit.name}</span>
                      <input required type="number" min="0.0001" step="any" value={unit.factor} onChange={(event) => updateUnitConversion(index, 'factor', event.target.value)} placeholder="e.g. 12" />
                    </label>
                    <label className="item-field">
                      <span>{t('Retail price')} (ETB)</span>
                      <input required type="number" min="0" step="0.01" value={unit.retailPrice} onChange={(event) => updateUnitConversion(index, 'retailPrice', event.target.value)} placeholder="0.00" />
                    </label>
                    <label className="item-field">
                      <span>{t('Wholesale price')} (ETB)</span>
                      <input required type="number" min="0" step="0.01" value={unit.wholesalePrice} onChange={(event) => updateUnitConversion(index, 'wholesalePrice', event.target.value)} placeholder="0.00" />
                    </label>
                    <span className="unit-conversion-preview">1 {unit.name} = {unit.factor || '?'} {draft.uom}</span>
                    <button className="remove-unit-button" type="button" onClick={() => removeUnitConversion(index)} aria-label={`${t('Remove')} ${unit.name} ${t('conversion')}`}>{t('Remove')}</button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <div className="item-form-footer">
            <p className={`item-form-message ${messageType}`} role="status" aria-live="polite">{t(formMessage)}</p>
            <div className="item-form-actions">
              <button className="secondary-button" type="button" onClick={handleNew}>{t('New')}</button>
              <button className="save-item-button" type="submit">{t(editingCode ? 'Save changes' : 'Save item')}</button>
            </div>
          </div>
        </form>
      </section>

      <section className="data-panel item-catalog-panel" aria-labelledby="item-catalog-title">
        <div className="panel-heading">
          <div>
            <h2 id="item-catalog-title">{t('Item catalog')}</h2>
            <p>{t('Saved items with codes, tax, and ETB pricing.')}</p>
          </div>
          <span className="panel-count">{visibleItems.length} {t('items')}</span>
        </div>
        <div className="inventory-table-wrap">
          <table className="inventory-table item-catalog-table">
            <thead>
              <tr>
                <th scope="col">{t('Item code / name')}</th>
                <th scope="col">{t('Local code')}</th>
                <th scope="col">{t('International code')}</th>
                <th scope="col">{t('Expiry date')}</th>
                <th scope="col">{t('Alert')}</th>
                <th scope="col">{t('Base UOM')}</th>
                <th scope="col">{t('Unit conversions')}</th>
                <th scope="col">{t('Category')}</th>
                <th scope="col">{t('Tax')}</th>
                <th scope="col">{t('Cost')}</th>
                <th scope="col">{t('Base retail price')}</th>
                <th scope="col">{t('Base wholesale price')}</th>
                <th scope="col">{t('Stock')}</th>
                <th scope="col">{t('Action')}</th>
              </tr>
            </thead>
            <tbody>
              {visibleItems.map((item) => {
                const alert = getInventoryAlert(item);
                return (
                <tr className={alert.isAlert ? 'inventory-alert-row' : ''} key={item.code}>
                  <td><strong>{item.code}</strong><span className="product-sku">{item.name}</span></td>
                  <td>{item.localCode || '-'}</td>
                  <td>{item.internationalCode || '-'}</td>
                  <td>{item.expiryDate ? formatDate(item.expiryDate) : '-'}</td>
                  <td>{alert.isAlert ? <span className="inventory-alert-tag">{alert.reasons.map((reason) => t(reason)).join(' · ')}</span> : '-'}</td>
                  <td>{item.uom}</td>
                  <td>{formatItemUnits(item, language)}</td>
                  <td>{item.category}</td>
                  <td>{item.tax}%</td>
                  <td>{formatETB(item.cost)}</td>
                  <td>{formatETB(item.price)}</td>
                  <td>{formatETB(item.wholesalePrice)}</td>
                  <td>{item.stock}</td>
                  <td><button className="edit-item-button" type="button" onClick={() => handleEdit(item)} aria-label={`${t('Edit')} ${item.name}`}>{t('Edit')}</button></td>
                </tr>
                );
              })}
              {visibleItems.length === 0 && (
                <tr><td className="empty-table" colSpan={14}>{t('No items match these filters.')}</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function roundCurrency(amount) {
  return Math.round((amount + Number.EPSILON) * 100) / 100;
}

function getSaleAmounts(unitPrice, quantity, taxRate) {
  const subtotal = roundCurrency(unitPrice * quantity);
  const taxAmount = roundCurrency(subtotal * (taxRate / 100));
  return { subtotal, taxAmount, total: roundCurrency(subtotal + taxAmount) };
}

function getItemUnits(item) {
  return item.units?.length
    ? item.units
    : [{ name: item.uom, factor: 1, retailPrice: item.price, wholesalePrice: item.wholesalePrice }];
}

function SalesPOS({ items, onNavigate, onCompleteSale }) {
  const t = useTranslation();
  const [itemCode, setItemCode] = useState('');
  const [unitName, setUnitName] = useState('');
  const [priceType, setPriceType] = useState('retail');
  const [quantity, setQuantity] = useState('1');
  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [customerName, setCustomerName] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('success');
  const [receipt, setReceipt] = useState(null);
  const availableItems = items.filter((item) => item.stock > 0);
  const selectedItem = items.find((item) => item.code === itemCode);
  const itemUnits = selectedItem ? getItemUnits(selectedItem) : [];
  const selectedUnit = itemUnits.find((unit) => unit.name === unitName) || itemUnits[0];
  const priceField = priceType === 'retail' ? 'retailPrice' : 'wholesalePrice';
  const unitPrice = Number(selectedUnit?.[priceField] ?? (priceType === 'retail'
    ? selectedItem?.price
    : selectedItem?.wholesalePrice) ?? 0);
  const cartSubtotal = roundCurrency(cart.reduce((total, line) => total + line.subtotal, 0));
  const cartTax = roundCurrency(cart.reduce((total, line) => total + line.taxAmount, 0));
  const cartTotal = roundCurrency(cartSubtotal + cartTax);

  function setError(text) {
    setMessage(text);
    setMessageType('error');
  }

  function handleAddToCart(event) {
    event.preventDefault();
    setMessage('');

    if (!selectedItem || !selectedUnit) {
      setError(t('Select an inventory item and unit first.'));
      return;
    }

    const parsedQuantity = Number(quantity);
    const conversionFactor = Number(selectedUnit.factor || 1);
    if (!Number.isFinite(parsedQuantity) || parsedQuantity <= 0
      || !Number.isFinite(conversionFactor) || conversionFactor <= 0
      || !Number.isFinite(unitPrice) || unitPrice < 0) {
      setError(t('Enter a valid quantity and confirm this unit has a valid price.'));
      return;
    }

    const baseQuantity = parsedQuantity * conversionFactor;
    const alreadyReserved = cart
      .filter((line) => line.itemCode === selectedItem.code)
      .reduce((total, line) => total + line.baseQuantity, 0);
    if (selectedItem.stock - alreadyReserved < baseQuantity - 0.000001) {
      setError(`${t('Not enough')} ${selectedItem.uom} ${t('in stock. Available:')} ${Math.max(0, selectedItem.stock - alreadyReserved)}.`);
      return;
    }

    const amounts = getSaleAmounts(unitPrice, parsedQuantity, Number(selectedItem.tax) || 0);
    const lineKey = `${selectedItem.code}:${selectedUnit.name}:${priceType}`;
    const newLine = {
      lineKey,
      itemCode: selectedItem.code,
      itemName: selectedItem.name,
      category: selectedItem.category,
      unitName: selectedUnit.name,
      baseUnit: selectedItem.uom,
      conversionFactor,
      unitCost: Number(selectedItem.cost) * conversionFactor,
      quantity: parsedQuantity,
      baseQuantity,
      priceType,
      unitPrice,
      taxRate: Number(selectedItem.tax) || 0,
      costAmount: roundCurrency(Number(selectedItem.cost) * baseQuantity),
      ...amounts,
    };

    setCart((currentCart) => {
      const existingLine = currentCart.find((line) => line.lineKey === lineKey);
      if (!existingLine) {
        return [...currentCart, newLine];
      }

      const nextQuantity = existingLine.quantity + parsedQuantity;
      return currentCart.map((line) => line.lineKey === lineKey
        ? {
          ...line,
          quantity: nextQuantity,
          baseQuantity: nextQuantity * conversionFactor,
          costAmount: roundCurrency(existingLine.unitCost * nextQuantity),
          ...getSaleAmounts(unitPrice, nextQuantity, Number(selectedItem.tax) || 0),
        }
        : line);
    });
    setReceipt(null);
    setQuantity('1');
  }

  function updateCartQuantity(lineKey, value) {
    const nextQuantity = Number(value);
    const line = cart.find((cartLine) => cartLine.lineKey === lineKey);
    if (!line || !Number.isFinite(nextQuantity) || nextQuantity <= 0) {
      setError(t('Cart quantity must be greater than zero.'));
      return;
    }

    const item = items.find((inventoryItem) => inventoryItem.code === line.itemCode);
    const otherReserved = cart
      .filter((cartLine) => cartLine.itemCode === line.itemCode && cartLine.lineKey !== lineKey)
      .reduce((total, cartLine) => total + cartLine.baseQuantity, 0);
    const requiredBaseQuantity = nextQuantity * line.conversionFactor;
    if (!item || item.stock - otherReserved < requiredBaseQuantity - 0.000001) {
      setError(`${t('Not enough stock for')} ${line.itemName}.`);
      return;
    }

    setCart((currentCart) => currentCart.map((cartLine) => cartLine.lineKey === lineKey
      ? {
        ...cartLine,
        quantity: nextQuantity,
        baseQuantity: requiredBaseQuantity,
        costAmount: roundCurrency(cartLine.unitCost * nextQuantity),
        ...getSaleAmounts(cartLine.unitPrice, nextQuantity, cartLine.taxRate),
      }
      : cartLine));
    setMessage('');
  }

  function handleCheckout(event) {
    event.preventDefault();
    setMessage('');
    if (cart.length === 0) {
      setError(t('Add at least one item before completing a sale.'));
      return;
    }
    if (paymentMethod === 'credit' && !customerName.trim()) {
      setError(t('Enter the customer name for a credit sale.'));
      return;
    }

    const result = onCompleteSale({ lines: cart, paymentMethod, customerName });
    if (result.error) {
      setError(result.error);
      return;
    }

    setReceipt(result.sale);
    setCart([]);
    setCustomerName('');
    setPaymentMethod('cash');
    setMessage(`${t('Sale completed. Receipt')} ${result.sale.receiptNo} ${t('is ready.')}`);
    setMessageType('success');
  }

  if (availableItems.length === 0) {
    return (
      <section className="data-panel pos-empty-state">
        <h2>{t('No stock available for sale')}</h2>
        <p>{t('Add an inventory item or update stock before creating a sale.')}</p>
        <button className="save-item-button" type="button" onClick={() => onNavigate('inventory')}>{t('Go to Inventory')}</button>
      </section>
    );
  }

  return (
    <div className="pos-page">
      <div className="pos-layout">
        <section className="data-panel">
          <div className="panel-heading">
            <div>
              <h2>{t('Build sale')}</h2>
              <p>{t('Select an inventory item, selling unit, and price tier.')}</p>
            </div>
            <span className="panel-count">{availableItems.length} {t('items available')}</span>
          </div>
          <form className="item-form" onSubmit={handleAddToCart}>
            <div className="item-fields-grid pos-fields-grid">
              <label className="item-field">
                <span>{t('Inventory item')} <b>*</b></span>
                <select required value={itemCode} onChange={(event) => {
                  const item = items.find((candidate) => candidate.code === event.target.value);
                  setItemCode(event.target.value);
                  setUnitName(item?.uom || '');
                  setMessage('');
                }}>
                  <option value="">{t('Select an item')}</option>
                  {items.map((item) => (
                    <option value={item.code} key={item.code} disabled={item.stock <= 0}>
                      {item.name} · {item.stock} {item.uom} {t('available')}
                    </option>
                  ))}
                </select>
              </label>
              <label className="item-field">
                <span>{t('Selling unit')} <b>*</b></span>
                <select required disabled={!selectedItem} value={selectedUnit?.name || ''} onChange={(event) => setUnitName(event.target.value)}>
                  {itemUnits.map((unit) => (
                    <option value={unit.name} key={unit.name}>
                      {unit.name} {unit.factor > 1 ? `(1 ${unit.name} = ${unit.factor} ${selectedItem.uom})` : ''}
                    </option>
                  ))}
                </select>
              </label>
              <label className="item-field">
                <span>{t('Price type')} <b>*</b></span>
                <select value={priceType} onChange={(event) => setPriceType(event.target.value)}>
                  <option value="retail">{t('Retail')}</option>
                  <option value="wholesale">{t('Wholesale')}</option>
                </select>
              </label>
              <label className="item-field">
                <span>{t('Quantity')} <b>*</b></span>
                <input required type="number" min="0.001" step="any" value={quantity} onChange={(event) => setQuantity(event.target.value)} />
              </label>
              <label className="item-field">
                <span>{t('Unit price')} (ETB)</span>
                <input readOnly value={selectedItem ? formatETB(unitPrice) : '-'} />
              </label>
            </div>
            {selectedItem && (
              <p className="pos-stock-note">
                {t('Available stock:')} <strong>{selectedItem.stock} {selectedItem.uom}</strong>
                {selectedUnit && selectedUnit.factor > 1 && ` · ${Math.floor(selectedItem.stock / selectedUnit.factor)} ${selectedUnit.name}`}
              </p>
            )}
            <div className="pos-form-actions">
              <button className="save-item-button" type="submit">{t('Add to cart')}</button>
            </div>
          </form>
        </section>

        <section className="data-panel pos-cart-panel">
          <div className="panel-heading">
            <div>
              <h2>{t('Current sale')}</h2>
              <p>{cart.length} {t(cart.length === 1 ? 'line item' : 'line items')}</p>
            </div>
            <span className="pos-cart-total">{formatETB(cartTotal)}</span>
          </div>
          <div className="inventory-table-wrap">
            <table className="inventory-table pos-cart-table">
              <thead>
                <tr>
                  <th scope="col">{t('Item')}</th>
                  <th scope="col">{t('Price type / unit')}</th>
                  <th scope="col">{t('Qty')}</th>
                  <th scope="col">{t('Unit price')}</th>
                  <th scope="col">{t('Total')}</th>
                  <th scope="col">{t('Action')}</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((line) => (
                  <tr key={line.lineKey}>
                    <td>{line.itemName}</td>
                    <td>{t(line.priceType)} · {line.unitName}</td>
                    <td>
                      <input
                        className="pos-quantity-input"
                        aria-label={`${t('Quantity of')} ${line.itemName}`}
                        type="number"
                        min="0.001"
                        step="any"
                        value={line.quantity}
                        onChange={(event) => updateCartQuantity(line.lineKey, event.target.value)}
                      />
                    </td>
                    <td>{formatETB(line.unitPrice)}</td>
                    <td>{formatETB(line.total)}</td>
                    <td><button className="remove-unit-button" type="button" onClick={() => setCart((current) => current.filter((entry) => entry.lineKey !== line.lineKey))}>{t('Remove')}</button></td>
                  </tr>
                ))}
                {cart.length === 0 && <tr><td className="empty-table" colSpan={6}>{t('Add items to start a sale.')}</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="pos-totals">
            <div><span>{t('Subtotal')}</span><strong>{formatETB(cartSubtotal)}</strong></div>
            <div><span>{t('Tax')}</span><strong>{formatETB(cartTax)}</strong></div>
            <div className="pos-grand-total"><span>{t('Total due')}</span><strong>{formatETB(cartTotal)}</strong></div>
          </div>
        </section>
      </div>

      <form className="data-panel pos-payment-panel" onSubmit={handleCheckout}>
        <div className="panel-heading">
          <div>
            <h2>{t('Payment')}</h2>
            <p>{t('Choose how this sale is being paid.')}</p>
          </div>
        </div>
        <div className="item-fields-grid pos-fields-grid">
          <label className="item-field">
            <span>{t('Payment method')} <b>*</b></span>
            <select value={paymentMethod} onChange={(event) => setPaymentMethod(event.target.value)}>
              <option value="cash">{t('Cash')}</option>
              <option value="telebirr">Telebirr</option>
              <option value="bank">{t('Bank transfer')}</option>
              <option value="credit">{t('Credit')}</option>
            </select>
          </label>
          {paymentMethod === 'credit' && (
            <label className="item-field">
              <span>{t('Customer name')} <b>*</b></span>
              <input required value={customerName} onChange={(event) => setCustomerName(event.target.value)} placeholder={t('Enter customer name')} />
            </label>
          )}
        </div>
        <div className="item-form-footer">
          <p className={`item-form-message ${messageType}`} role="status" aria-live="polite">{t(message)}</p>
          <button className="save-item-button" type="submit" disabled={cart.length === 0}>{t('Complete sale')} · {formatETB(cartTotal)}</button>
        </div>
      </form>

      {receipt && (
        <section className="receipt-print" aria-label={t('Printable receipt')}>
          <div className="receipt-header">
            <strong>NEXORA</strong>
            <span>Erkab Store · {t('Main Branch')}</span>
            <span>{t('Sales receipt')}</span>
          </div>
          <div className="receipt-meta">
            <span>{t('Receipt')}: {receipt.receiptNo}</span>
            <span>{t('Date')}: {receipt.dateLabel}</span>
            <span>{t('Payment')}: {t(receipt.paymentMethodLabel)}</span>
            {receipt.customerName && <span>{t('Customer')}: {receipt.customerName}</span>}
          </div>
          <div className="inventory-table-wrap">
            <table className="inventory-table receipt-table">
              <thead><tr><th scope="col">{t('Item')}</th><th scope="col">{t('Qty')}</th><th scope="col">{t('Amount')}</th></tr></thead>
              <tbody>
                {receipt.lines.map((line) => (
                  <tr key={line.lineKey}>
                    <td>{line.itemName}<small>{t(line.priceType)} · {line.unitName} × {formatETB(line.unitPrice)}</small></td>
                    <td>{line.quantity}</td>
                    <td>{formatETB(line.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="receipt-totals">
            <div><span>{t('Subtotal')}</span><strong>{formatETB(receipt.subtotal)}</strong></div>
            <div><span>{t('Tax')}</span><strong>{formatETB(receipt.taxTotal)}</strong></div>
            <div><span>{t('Total')}</span><strong>{formatETB(receipt.amount)}</strong></div>
            {receipt.balanceDue > 0 && <div><span>{t('Balance due')}</span><strong>{formatETB(receipt.balanceDue)}</strong></div>}
          </div>
          <p className="receipt-thanks">{t('Thank you for shopping with us.')}</p>
          <div className="receipt-actions">
            <button className="save-item-button" type="button" onClick={() => window.print()}>{t('Print receipt')}</button>
          </div>
        </section>
      )}
    </div>
  );
}

function CreditManagement({ sales, payments, onRecordPayment }) {
  const t = useTranslation();
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('success');
  const balanceMap = sales.reduce((accounts, sale) => {
    const balanceDue = Number(sale.balanceDue) || 0;
    const name = sale.customerName?.trim();
    if (balanceDue <= 0 || !name) {
      return accounts;
    }

    const key = name.toLowerCase();
    const account = accounts.get(key) || { name, invoiceCount: 0, balance: 0 };
    account.invoiceCount += 1;
    account.balance = roundCurrency(account.balance + balanceDue);
    accounts.set(key, account);
    return accounts;
  }, new Map());
  const creditAccounts = Array.from(balanceMap.values()).sort((a, b) => a.name.localeCompare(b.name));
  const selectedAccount = creditAccounts.find((account) => account.name.toLowerCase() === selectedCustomer.toLowerCase());

  function openPaymentForm(account) {
    setSelectedCustomer(account.name);
    setAmount(account.balance.toFixed(2));
    setPaymentMethod('cash');
    setMessage('');
  }

  function handlePayment(event) {
    event.preventDefault();
    setMessage('');
    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setMessage(t('Enter a payment amount greater than zero.'));
      setMessageType('error');
      return;
    }

    const result = onRecordPayment(selectedCustomer, numericAmount, paymentMethod);
    if (result.error) {
      setMessage(result.error);
      setMessageType('error');
      return;
    }

    setAmount('');
    setMessage(`${formatETB(result.payment.amount)} ${t('payment recorded for')} ${selectedCustomer}.`);
    setMessageType('success');
  }

  return (
    <div className="credit-page">
      <section className="data-panel">
        <div className="panel-heading">
          <div>
            <h2>{t('Unpaid customer balances')}</h2>
            <p>{t('Credit sales grouped by customer, with current outstanding amounts.')}</p>
          </div>
          <span className="panel-count">{creditAccounts.length} {t('customers')}</span>
        </div>
        <div className="inventory-table-wrap">
          <table className="inventory-table credit-table">
            <thead>
              <tr><th scope="col">{t('Customer')}</th><th scope="col">{t('Unpaid invoices')}</th><th scope="col">{t('Balance due')}</th><th scope="col">{t('Action')}</th></tr>
            </thead>
            <tbody>
              {creditAccounts.map((account) => (
                <tr key={account.name.toLowerCase()}>
                  <td>{account.name}</td>
                  <td>{account.invoiceCount}</td>
                  <td>{formatETB(account.balance)}</td>
                  <td>
                    <button className="edit-item-button" type="button" onClick={() => openPaymentForm(account)} aria-label={`${t('Record payment for')} ${account.name}`}>
                      {t('Record payment')}
                    </button>
                  </td>
                </tr>
              ))}
              {creditAccounts.length === 0 && (
                <tr><td className="empty-table" colSpan={4}>{t('No customers have unpaid credit balances.')}</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedCustomer && (
        <section className="data-panel credit-payment-panel" aria-labelledby="credit-payment-title">
          <div className="panel-heading">
            <div>
              <h2 id="credit-payment-title">{t('Record a payment')}</h2>
              <p>{selectedAccount ? `${selectedCustomer} · ${t('Balance')} ${formatETB(selectedAccount.balance)}` : selectedCustomer}</p>
            </div>
            <button className="secondary-button" type="button" onClick={() => setSelectedCustomer('')}>{t('Close')}</button>
          </div>
          {selectedAccount && (
            <form className="item-form" onSubmit={handlePayment}>
              <div className="item-fields-grid pos-fields-grid">
                <label className="item-field">
                  <span>{t('Payment amount (ETB)')} <b>*</b></span>
                  <input required type="number" min="0.01" max={selectedAccount.balance} step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} />
                </label>
                <label className="item-field">
                  <span>{t('Payment method')} <b>*</b></span>
                  <select value={paymentMethod} onChange={(event) => setPaymentMethod(event.target.value)}>
                    <option value="cash">{t('Cash')}</option>
                    <option value="telebirr">Telebirr</option>
                    <option value="bank">{t('Bank transfer')}</option>
                  </select>
                </label>
              </div>
              <div className="item-form-footer">
                <p className={`item-form-message ${messageType}`} role="status" aria-live="polite">{t(message)}</p>
                <button className="save-item-button" type="submit">{t('Save payment')}</button>
              </div>
            </form>
          )}
          {!selectedAccount && <p className={`item-form-message ${messageType}`} role="status">{t(message)}</p>}
        </section>
      )}

      <DataTable
        title={t('Recent credit payments')}
        description={t('Payments recorded against customer balances.')}
        columns={[
          { key: 'dateLabel', label: t('Date') },
          { key: 'customerName', label: t('Customer') },
          { key: 'receiptNo', label: t('Reference') },
          { key: 'paymentMethodLabel', label: t('Method') },
          { key: 'amount', label: t('Amount'), format: 'currency' },
        ]}
        rows={payments}
      />
    </div>
  );
}

function createReportRows(sales, expenses) {
  const now = new Date();
  const today = dateDaysAgo(0);
  const weekStart = dateDaysAgo((now.getDay() + 6) % 7);
  const monthStart = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`;
  const periods = [
    { period: 'Daily', startDate: today, endDate: today },
    { period: 'Weekly', startDate: weekStart, endDate: today },
    { period: 'Monthly', startDate: monthStart, endDate: today },
  ];

  return periods.map((period) => {
    const periodSales = sales.filter((sale) =>
      sale.dateValue >= period.startDate && sale.dateValue <= period.endDate,
    );
    const periodExpenses = expenses.filter((expense) =>
      expense.dateValue >= period.startDate && expense.dateValue <= period.endDate,
    );
    const salesAmount = roundCurrency(periodSales.reduce(
      (total, sale) => total + Number(sale.subtotal ?? sale.amount ?? 0),
      0,
    ));
    const costOfGoodsSold = roundCurrency(periodSales.reduce(
      (total, sale) => total + (Number(sale.costOfGoodsSold) || 0),
      0,
    ));
    const otherExpenses = roundCurrency(periodExpenses.reduce(
      (total, expense) => total + (Number(expense.amount) || 0),
      0,
    ));
    const expensesAmount = roundCurrency(costOfGoodsSold + otherExpenses);

    return {
      ...period,
      dateRange: period.startDate === period.endDate
        ? formatDate(period.startDate)
        : `${formatDate(period.startDate)} – ${formatDate(period.endDate)}`,
      sales: salesAmount,
      costOfGoodsSold,
      otherExpenses,
      expenses: expensesAmount,
      netProfit: roundCurrency(salesAmount - expensesAmount),
    };
  });
}

function ReportsPage({ sales, expenses, onSaveExpense }) {
  const t = useTranslation();
  const [expenseDraft, setExpenseDraft] = useState({
    description: '',
    amount: '',
    dateValue: dateDaysAgo(0),
  });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('success');
  const reportRows = createReportRows(sales, expenses);

  function handleSaveExpense(event) {
    event.preventDefault();
    const description = expenseDraft.description.trim();
    const amount = Number(expenseDraft.amount);
    if (!description || !Number.isFinite(amount) || amount <= 0 || !expenseDraft.dateValue) {
      setMessage(t('Enter a description, valid amount, and date for the expense.'));
      setMessageType('error');
      return;
    }

    const result = onSaveExpense({ description, amount: roundCurrency(amount), dateValue: expenseDraft.dateValue });
    if (result.error) {
      setMessage(result.error);
      setMessageType('error');
      return;
    }

    setExpenseDraft({ description: '', amount: '', dateValue: dateDaysAgo(0) });
    setMessage(t('Expense recorded.'));
    setMessageType('success');
  }

  function handleExportCsv() {
    const headers = ['Period', 'Date range', 'Sales ETB', 'Cost of goods sold ETB', 'Other expenses ETB', 'Total expenses ETB', 'Net profit ETB'];
    const rows = reportRows.map((row) => [
      row.period,
      row.dateRange,
      row.sales.toFixed(2),
      row.costOfGoodsSold.toFixed(2),
      row.otherExpenses.toFixed(2),
      row.expenses.toFixed(2),
      row.netProfit.toFixed(2),
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(','))
      .join('\r\n');
    const csvFile = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' });
    const downloadUrl = window.URL.createObjectURL(csvFile);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = `nexora-sales-report-${dateDaysAgo(0)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => window.URL.revokeObjectURL(downloadUrl), 1000);
  }

  return (
    <div className="reports-page">
      <section className="data-panel">
        <div className="reports-toolbar">
          <div>
            <h2>{t('Sales and profit summary')}</h2>
            <p>{t('Sales exclude tax. Expenses include item cost at sale and recorded expenses.')}</p>
          </div>
          <div className="reports-actions">
            <button className="secondary-button" type="button" onClick={handleExportCsv}>{t('Export CSV')}</button>
            <button className="secondary-button" type="button" onClick={() => window.print()}>{t('Print report')}</button>
          </div>
        </div>
        <div className="report-print-area">
          <h2 className="report-print-title">NEXORA · {t('Sales and profit report')}</h2>
          <p className="report-print-date">{t('Generated')} {formatDate(dateDaysAgo(0))} · {t('Amounts in ETB')}</p>
          <div className="inventory-table-wrap">
            <table className="inventory-table report-summary-table">
              <thead>
                <tr>
                  <th scope="col">{t('Period')}</th>
                  <th scope="col">{t('Date range')}</th>
                  <th scope="col">{t('Sales')}</th>
                  <th scope="col">{t('Cost of goods')}</th>
                  <th scope="col">{t('Other expenses')}</th>
                  <th scope="col">{t('Total expenses')}</th>
                  <th scope="col">{t('Net profit')}</th>
                </tr>
              </thead>
              <tbody>
                {reportRows.map((row) => (
                  <tr key={row.period}>
                    <td>{t(row.period)}</td>
                    <td>{row.dateRange}</td>
                    <td>{formatETB(row.sales)}</td>
                    <td>{formatETB(row.costOfGoodsSold)}</td>
                    <td>{formatETB(row.otherExpenses)}</td>
                    <td>{formatETB(row.expenses)}</td>
                    <td><strong className={row.netProfit < 0 ? 'negative-profit' : 'positive-profit'}>{formatETB(row.netProfit)}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="data-panel">
        <div className="panel-heading">
          <div>
            <h2>{t('Record an expense')}</h2>
            <p>{t('Add operating expenses to daily, weekly, and monthly reports.')}</p>
          </div>
        </div>
        <form className="item-form" onSubmit={handleSaveExpense}>
          <div className="item-fields-grid pos-fields-grid">
            <label className="item-field">
              <span>{t('Description')} <b>*</b></span>
              <input required value={expenseDraft.description} onChange={(event) => setExpenseDraft((current) => ({ ...current, description: event.target.value }))} placeholder={t('e.g. Delivery cost')} />
            </label>
            <label className="item-field">
              <span>{t('Amount')} (ETB) <b>*</b></span>
              <input required type="number" min="0.01" step="0.01" value={expenseDraft.amount} onChange={(event) => setExpenseDraft((current) => ({ ...current, amount: event.target.value }))} placeholder="0.00" />
            </label>
            <label className="item-field">
              <span>{t('Expense date')} <b>*</b></span>
              <input required type="date" value={expenseDraft.dateValue} onChange={(event) => setExpenseDraft((current) => ({ ...current, dateValue: event.target.value }))} />
            </label>
          </div>
          <div className="item-form-footer">
            <p className={`item-form-message ${messageType}`} role="status" aria-live="polite">{t(message)}</p>
            <button className="save-item-button" type="submit">{t('Save expense')}</button>
          </div>
        </form>
      </section>

      <DataTable
        title={t('Recorded expenses')}
        description={t('Operating expenses added to the report totals.')}
        columns={[
          { key: 'dateLabel', label: t('Date') },
          { key: 'description', label: t('Description') },
          { key: 'amount', label: t('Amount'), format: 'currency' },
        ]}
        rows={expenses}
      />
    </div>
  );
}

function DashboardView({ activeView, onNavigate, searchTerm, dateFrom, dateTo, items, sales, payments, expenses, onSaveItem, onCompleteSale, onRecordPayment, onSaveExpense, settings, onSettingChange }) {
  const t = useTranslation();
  const today = dateDaysAgo(0);
  const todaySales = sales
    .filter((sale) => sale.dateValue === today)
    .reduce((total, sale) => total + Number(sale.subtotal ?? sale.amount ?? 0), 0);
  const stockValue = items.reduce((total, item) => total + item.stock * item.cost, 0);
  const lowStockItems = items.filter((item) => item.stock < 5);
  const alertItems = items.filter((item) => getInventoryAlert(item).isAlert);
  const stockAlertRows = alertItems.map((item) => ({
    ...item,
    alert: getInventoryAlert(item).reasons.join(' · '),
  }));
  const customerCredit = sales.reduce((total, sale) => total + (Number(sale.balanceDue) || 0), 0);

  if (activeView === 'overview') {
    return (
      <>
        <MetricGrid items={[
          { label: "Today's sales", value: formatETB(todaySales), note: 'Sales before tax today', icon: 'ETB' },
          { label: 'Total stock value', value: formatETB(stockValue), note: 'Current inventory at cost', icon: 'ETB' },
          { label: 'Low stock items', value: String(lowStockItems.length), note: 'Under 5 units', icon: '!', alert: lowStockItems.length > 0 },
          { label: 'Total customer credit', value: formatETB(customerCredit), note: 'Outstanding customer balances', icon: 'ETB' },
        ]} />
        <section className="data-panel dashboard-alert-panel" aria-label={t('Inventory alerts')}>
          <div className="panel-heading">
            <div>
              <h2>{t('Inventory alerts')}</h2>
              <p>{t('Low stock under 5 units and items expiring within 30 days.')}</p>
            </div>
            <div className="alert-panel-actions">
              <span className="panel-count">{alertItems.length} {t('alerts')}</span>
              <button className="text-action" type="button" onClick={() => onNavigate('low-stock')}>{t('View all')}</button>
            </div>
          </div>
          {alertItems.length === 0 && <p className="dashboard-no-alerts">{t('No low-stock or expiry alerts.')}</p>}
          {alertItems.map((item) => {
            const alert = getInventoryAlert(item);
            return (
              <div className="dashboard-alert-row" key={item.code}>
                <span className="dashboard-alert-icon" aria-hidden="true">!</span>
                <span className="dashboard-alert-item"><strong>{item.name}</strong><small>{item.code} · {item.stock} {item.uom}{item.expiryDate ? ` · Expires ${formatDate(item.expiryDate)}` : ''}</small></span>
                <span className="inventory-alert-tag">{alert.reasons.map((reason) => t(reason)).join(' · ')}</span>
              </div>
            );
          })}
        </section>
      </>
    );
  }

  if (activeView === 'sales') {
    return <SalesPOS items={items} onNavigate={onNavigate} onCompleteSale={onCompleteSale} />;
  }

  if (activeView === 'credit') {
    return <CreditManagement sales={sales} payments={payments} onRecordPayment={onRecordPayment} />;
  }

  if (activeView === 'reports') {
    return <ReportsPage sales={sales} expenses={expenses} onSaveExpense={onSaveExpense} />;
  }

  if (activeView === 'inventory') {
    return (
      <ItemManagement
        items={items}
        onSaveItem={onSaveItem}
        searchTerm={searchTerm}
        dateFrom={dateFrom}
        dateTo={dateTo}
      />
    );
  }

  if (activeView === 'low-stock') {
    return (
      <DataTable
        title="Low stock and expiry alerts"
        description="Items under 5 units or expiring within the next 30 days."
        columns={[
          { key: 'name', label: 'Product' },
          { key: 'sku', label: 'SKU' },
          { key: 'stock', label: 'On hand' },
          { key: 'expiryDate', label: 'Expiry date' },
          { key: 'alert', label: 'Alert' },
          { key: 'status', label: 'Status', type: 'status' },
        ]}
        rows={stockAlertRows}
        searchTerm={searchTerm}
        dateFrom={dateFrom}
        dateTo={dateTo}
      />
    );
  }

  return (
    <section className="data-panel settings-panel" aria-labelledby="settings-title">
      <div className="panel-heading">
        <div>
          <h2 id="settings-title">{t('Store preferences')}</h2>
          <p>{t('Manage your local dashboard settings')}</p>
        </div>
      </div>
      <label className="setting-row">
        <span><strong>{t('Email notifications')}</strong><small>{t('Receive a summary of daily store activity.')}</small></span>
        <input type="checkbox" checked={settings.emailNotifications} onChange={(event) => onSettingChange('emailNotifications', event.target.checked)} />
      </label>
      <label className="setting-row">
        <span><strong>{t('Low stock alerts')}</strong><small>{t('Highlight products that need to be reordered.')}</small></span>
        <input type="checkbox" checked={settings.lowStockAlerts} onChange={(event) => onSettingChange('lowStockAlerts', event.target.checked)} />
      </label>
      <div className="settings-info">
        <span className="sidebar-branch-label">{t('ACTIVE LOCATION')}</span>
        <strong>Erkab Store · {t('Main Branch')}</strong>
        <p>{t('Settings are stored in this demo interface only.')}</p>
      </div>
    </section>
  );
}

function Dashboard({ onLogout, language, onToggleLanguage }) {
  const t = useTranslation();
  const [activeView, setActiveView] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [items, setItems] = useState([]);
  const [sales, setSales] = useState([]);
  const [payments, setPayments] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [settings, setSettings] = useState({ emailNotifications: true, lowStockAlerts: true });
  const lowStockCount = items.filter((item) => getInventoryAlert(item).isAlert).length;
  const activeSection = dashboardNavigation.find((item) => item.id === activeView);
  const pageTitles = {
    overview: ['Dashboard', 'Business summary at a glance.'],
    sales: ['Sales (POS)', 'Create a sale from your current inventory.'],
    credit: ['Credit', 'Review unpaid balances and record customer payments.'],
    inventory: ['Inventory', 'Manage stock levels across your product catalog.'],
    'low-stock': ['Stock alerts', 'Review low-stock and near-expiry items.'],
    reports: ['Reports', 'Review daily, weekly, and monthly sales and profit.'],
    settings: ['Settings', 'Configure your dashboard preferences.'],
  };
  const [pageTitle, pageDescription] = pageTitles[activeView];
  const filterableViews = ['inventory', 'low-stock'];
  const hasInvalidDateRange = dateFrom && dateTo && dateFrom > dateTo;

  function handleSaveItem(savedItem, originalCode) {
    setItems((currentItems) =>
      originalCode
        ? currentItems.map((item) => item.code === originalCode ? savedItem : item)
        : [savedItem, ...currentItems],
    );
  }

  function handleCompleteSale({ lines, paymentMethod, customerName }) {
    if (!Array.isArray(lines) || lines.length === 0) {
      return { error: 'Add at least one item before completing a sale.' };
    }
    if (!['cash', 'telebirr', 'bank', 'credit'].includes(paymentMethod)) {
      return { error: 'Choose a valid payment method.' };
    }
    if (paymentMethod === 'credit' && !customerName.trim()) {
      return { error: 'Enter the customer name for a credit sale.' };
    }

    const stockRequired = new Map();
    for (const line of lines) {
      if (!Number.isFinite(line.baseQuantity) || line.baseQuantity <= 0) {
        return { error: `Invalid quantity for ${line.itemName}.` };
      }
      stockRequired.set(line.itemCode, (stockRequired.get(line.itemCode) || 0) + line.baseQuantity);
    }

    for (const [code, required] of stockRequired) {
      const item = items.find((inventoryItem) => inventoryItem.code === code);
      if (!item || item.stock < required - 0.000001) {
        return { error: `Insufficient stock for ${item?.name || code}. Update the cart and try again.` };
      }
    }

    const now = new Date();
    const dateValue = dateDaysAgo(0);
    const subtotal = roundCurrency(lines.reduce((total, line) => total + line.subtotal, 0));
    const taxTotal = roundCurrency(lines.reduce((total, line) => total + line.taxAmount, 0));
    const costOfGoodsSold = roundCurrency(lines.reduce((total, line) => total + (Number(line.costAmount) || 0), 0));
    const amount = roundCurrency(subtotal + taxTotal);
    const paymentMethodLabel = {
      cash: 'Cash',
      telebirr: 'Telebirr',
      bank: 'Bank transfer',
      credit: 'Credit',
    }[paymentMethod];
    const receiptNo = `POS-${now.getTime()}`;
    const sale = {
      id: receiptNo,
      receiptNo,
      createdAt: now.toISOString(),
      dateValue,
      dateLabel: formatDate(dateValue, now.toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit' })),
      customerName: paymentMethod === 'credit' ? customerName.trim() : '',
      paymentMethod,
      paymentMethodLabel,
      lines: lines.map((line) => ({ ...line })),
      subtotal,
      taxTotal,
      costOfGoodsSold,
      amount,
      amountPaid: paymentMethod === 'credit' ? 0 : amount,
      balanceDue: paymentMethod === 'credit' ? amount : 0,
    };

    setItems((currentItems) => currentItems.map((item) => {
      const soldQuantity = stockRequired.get(item.code);
      if (!soldQuantity) {
        return item;
      }

      const stock = Math.max(0, Math.round((item.stock - soldQuantity) * 1e6) / 1e6);
      return {
        ...item,
        stock,
        status: stock === 0 ? 'Out of stock' : stock < 5 ? 'Low stock' : 'In stock',
      };
    }));
    setSales((currentSales) => [sale, ...currentSales]);
    return { sale };
  }

  function handleRecordCreditPayment(customerName, amount, paymentMethod) {
    const name = customerName.trim();
    const numericAmount = roundCurrency(Number(amount));
    if (!name || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      return { error: 'Enter a valid customer and payment amount.' };
    }
    if (!['cash', 'telebirr', 'bank'].includes(paymentMethod)) {
      return { error: 'Choose a valid payment method.' };
    }

    const customerKey = name.toLowerCase();
    const outstandingSales = sales
      .map((sale, index) => ({ sale, index }))
      .filter(({ sale }) => sale.paymentMethod === 'credit'
        && sale.customerName.trim().toLowerCase() === customerKey
        && sale.balanceDue > 0)
      .sort((a, b) => a.sale.createdAt.localeCompare(b.sale.createdAt));
    const balance = roundCurrency(outstandingSales.reduce((total, entry) => total + entry.sale.balanceDue, 0));
    if (balance <= 0) {
      return { error: 'This customer has no outstanding credit balance.' };
    }
    if (numericAmount > balance) {
      return { error: `Payment cannot exceed the outstanding balance of ${formatETB(balance)}.` };
    }

    let remaining = numericAmount;
    const updatedSales = [...sales];
    for (const { sale, index } of outstandingSales) {
      if (remaining <= 0) {
        break;
      }

      const applied = Math.min(sale.balanceDue, remaining);
      updatedSales[index] = {
        ...sale,
        amountPaid: roundCurrency(sale.amountPaid + applied),
        balanceDue: roundCurrency(sale.balanceDue - applied),
      };
      remaining = roundCurrency(remaining - applied);
    }

    const now = new Date();
    const dateValue = dateDaysAgo(0);
    const receiptNo = `PAY-${now.getTime()}`;
    const payment = {
      id: receiptNo,
      receiptNo,
      customerName: name,
      amount: numericAmount,
      paymentMethod,
      paymentMethodLabel: { cash: 'Cash', telebirr: 'Telebirr', bank: 'Bank transfer' }[paymentMethod],
      dateValue,
      dateLabel: formatDate(dateValue, now.toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit' })),
    };

    setSales(updatedSales);
    setPayments((currentPayments) => [payment, ...currentPayments]);
    return { payment };
  }

  function handleSaveExpense(expense) {
    const description = expense.description.trim();
    const amount = Number(expense.amount);
    if (!description || !Number.isFinite(amount) || amount <= 0
      || !/^\d{4}-\d{2}-\d{2}$/.test(expense.dateValue)) {
      return { error: 'Enter a valid description, amount, and expense date.' };
    }

    const savedExpense = {
      id: `EXP-${Date.now()}`,
      description,
      amount: roundCurrency(amount),
      dateValue: expense.dateValue,
      dateLabel: formatDate(expense.dateValue),
    };
    setExpenses((currentExpenses) => [savedExpense, ...currentExpenses]);
    return { expense: savedExpense };
  }

  return (
    <main className="dashboard-page" lang={language}>
      <aside className="dashboard-sidebar">
        <a className="brand dashboard-brand" href="#overview" aria-label={`NEXORA ${t('Dashboard')}`} onClick={() => setActiveView('overview')}>
          <span className="brand-mark" aria-hidden="true">N</span>
          <span className="brand-name">NEXORA</span>
        </a>

        <p className="sidebar-label">{t('WORKSPACE')}</p>
        <nav className="dashboard-nav" aria-label={t('Main navigation')}>
          {dashboardNavigation.map((item) => (
            <button
              className={`dashboard-nav-link ${activeView === item.id ? 'active' : ''}`}
              type="button"
              key={item.id}
              onClick={() => {
                setActiveView(item.id);
                setSearchTerm('');
              }}
              aria-current={activeView === item.id ? 'page' : undefined}
            >
              <span className="dashboard-nav-icon" aria-hidden="true">{item.icon}</span>
              <span>{t(item.label)}</span>
              {item.id === 'low-stock' && <span className="nav-badge">{lowStockCount}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-branch">
          <span className="sidebar-branch-label">{t('ACTIVE BRANCH')}</span>
          <strong>Erkab Store</strong>
          <span>{t('Main Branch')}</span>
        </div>
      </aside>

      <section className="dashboard-main" id="overview">
        <header className="dashboard-topbar">
          <div className="topbar-location">
            <span className="status-dot" aria-hidden="true" />
            Erkab Store <span aria-hidden="true">/</span> {t('Main Branch')}
          </div>
          <div className="topbar-account">
            <LanguageToggle language={language} onToggle={onToggleLanguage} />
            <span className="account-avatar" aria-hidden="true">SA</span>
            <span className="account-name">{language === 'am' ? 'የስርዓት አስተዳዳሪ' : 'system admin'}</span>
            <button className="logout-button" type="button" onClick={onLogout}>
              {t('Log out')}
            </button>
          </div>
        </header>

        <div className="dashboard-content">
          <div className="dashboard-welcome">
            <div>
              <p className="eyebrow">{t(activeSection.label).toUpperCase()}</p>
              <h1>{t(pageTitle)}</h1>
              <p className="dashboard-subtitle">{t(pageDescription)}</p>
            </div>
            <span className="dashboard-date">ETB</span>
          </div>
          {filterableViews.includes(activeView) && (
            <section className="dashboard-filterbar" aria-label={t('Filter dashboard data')}>
              <label className="dashboard-search">
                <span aria-hidden="true">/</span>
                <input
                  type="search"
                  placeholder={`${t('Search')} ${t(activeSection.label).toLowerCase()}...`}
                  aria-label={`${t('Search')} ${t(activeSection.label).toLowerCase()}`}
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </label>
              <div className="date-filters">
                <label className="date-filter">
                  <span>{t('From')}</span>
                  <input
                    type="date"
                    aria-label={t('Start date')}
                    value={dateFrom}
                    max={dateTo || undefined}
                    onChange={(event) => setDateFrom(event.target.value)}
                  />
                </label>
                <label className="date-filter">
                  <span>{t('To')}</span>
                  <input
                    type="date"
                    aria-label={t('End date')}
                    value={dateTo}
                    min={dateFrom || undefined}
                    onChange={(event) => setDateTo(event.target.value)}
                  />
                </label>
                <button
                  className="clear-filters-button"
                  type="button"
                  disabled={!searchTerm && !dateFrom && !dateTo}
                  onClick={() => {
                    setSearchTerm('');
                    setDateFrom('');
                    setDateTo('');
                  }}
                >
                  {t('Clear filters')}
                </button>
              </div>
              {hasInvalidDateRange && (
                <p className="filter-error" role="alert">{t('Start date must be on or before the end date.')}</p>
              )}
            </section>
          )}
          <DashboardView
            activeView={activeView}
            onNavigate={setActiveView}
            searchTerm={searchTerm}
            dateFrom={dateFrom}
            dateTo={dateTo}
            items={items}
            sales={sales}
            payments={payments}
            expenses={expenses}
            onSaveItem={handleSaveItem}
            onCompleteSale={handleCompleteSale}
            onRecordPayment={handleRecordCreditPayment}
            onSaveExpense={handleSaveExpense}
            settings={settings}
            onSettingChange={(key, value) => setSettings((current) => ({ ...current, [key]: value }))}
          />
        </div>
      </section>
    </main>
  );
}

function App() {
  const [language, setLanguage] = useState('en');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const t = (text) => translate(language, text);

  function toggleLanguage() {
    setLanguage((current) => current === 'en' ? 'am' : 'en');
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!username.trim() || !password) {
      setMessage('Please enter both your username and password.');
      return;
    }

    if (username.trim() === DEMO_USERNAME && password === DEMO_PASSWORD) {
      setIsAuthenticated(true);
      return;
    }

    setMessage('Invalid username or password.');
  }

  function handleLogout() {
    setIsAuthenticated(false);
    setUsername('');
    setPassword('');
    setMessage('');
  }

  if (isAuthenticated) {
    return (
      <LanguageContext.Provider value={language}>
        <Dashboard onLogout={handleLogout} language={language} onToggleLanguage={toggleLanguage} />
      </LanguageContext.Provider>
    );
  }

  return (
    <LanguageContext.Provider value={language}>
    <main className="login-page" lang={language}>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <section className="login-card" aria-labelledby="login-title">
        <div className="login-brand-row">
          <a className="brand" href="#" aria-label="NEXORA home">
            <span className="brand-mark" aria-hidden="true">N</span>
            <span className="brand-name">NEXORA</span>
          </a>
          <LanguageToggle language={language} onToggle={toggleLanguage} />
        </div>

        <header className="login-heading">
          <p className="business-tagline">{t('Smart business and inventory management')}</p>
          <p className="branch-welcome">{t('Welcome to Erkab Store Main Branch')}</p>
          <p className="eyebrow">{t('WELCOME BACK')}</p>
          <h1 id="login-title">{t('Sign in to your account')}</h1>
          <p className="login-subtitle">
            {t('Enter your details below to access your workspace.')}
          </p>
        </header>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="username">{t('Username')}</label>
            <input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              placeholder={t('Enter your username')}
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);
                setMessage('');
              }}
            />
          </div>

          <div className="form-field">
            <label htmlFor="password">{t('Password')}</label>
            <div className="password-field">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setMessage('');
                }}
              />
              <button
                className="password-toggle"
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={t(showPassword ? 'Hide password' : 'Show password')}
              >
                {t(showPassword ? 'Hide' : 'Show')}
              </button>
            </div>
          </div>

          <button className="login-button" type="submit">
            <span>{t('Login')}</span>
            <span className="button-arrow" aria-hidden="true">→</span>
          </button>

          <p className="form-message" role="status" aria-live="polite">
            {t(message)}
          </p>
        </form>

        <footer className="login-footer">
          <span className="status-dot" aria-hidden="true" />
          {t('Your workspace, ready when you are')}
        </footer>
      </section>
      <p className="page-caption">{t('A clearer way to work.')}</p>
    </main>
    </LanguageContext.Provider>
  );
}

export default App;
