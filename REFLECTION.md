# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
   -Plain DOM code is used to create and update each element by telling the program. In React we just create the UI, and React will handle the update.
2. Why must a component name start with a capital letter?
   -So React can differentiate between our components and HTML components
3. What does a fragment <>...</> do, and why not just use a <div>?
   -It ables you to group multiple elements without adding extra HTML elements.
4. Name one benefit of splitting the UI into small components.
   -Making the code easier to understand

# Week 6

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you
   never call setOrders yourself.

When place order is clicked, handplePlaceOrder() is called. It calls placeOrders(), passing user, cart items and checkout details. Inside placeOrders(), the cart items are grouped by vendor using a Map, a new order is created using writeBatch() containing its informations and batch.commit() saves it in Firestore. clearCart() is called to empty the shopping cart and redirected to orders page. useMyOrders() calls subscribeToMyOrders() with students' UID. This function uses Firestore's onSnapshot() to listen for changes to the orders. Whenever a new order is added, Firestore automatically sends the updated data to the application, and the callback updates the orders state using setOrders().
setOrders() is not called directly from the Orders page because Firestore's onSnapshot() automatically provides the latest order data. The state is updated through the subscription callback.

2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?

The orders collection is stored at the top level because orders need to be accessed independently from vendors. This makes it easier to retrieve all orders belonging to a particular student by querying the studentUid field, even when the orders come from different vendors. Each order also stores a copy of vendorName, item names and prices instead of only storing their IDs because it may change over time. By keeping a copy of these details when the order is placed, the order history can still display the original information even if the vendor updates or removes a menu item later. This makes displaying order history easier because the application does not need to retrieve the vendor and menu documents separately every time an order is displayed.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

The Daily Special data is stored in vendors/{vendorsId}/menu/{itemId}
e.g.
vendors/lim-chinese-restaurant/menu/2415935-chi-6

special(Boolean): indicates menu is daily special
specialEndsAt(Timestamp): store the expiry date and countdown

const expiryTime = item.specialEndsAt?.toMillis?.() ?? 0;
this code reads the expiry timestamp in DailySpecial.jsx
The countdown is calculated using this timestamp and updated every second. Firestore's onSnapshot() subscription allows the application to receive changes when the expiry timestamp is edited in Firebase Console.

## Week 7

1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.

match /menu/{itemId} {
allow read: if true;
allow write: if isAdmin()
|| (signedIn() && vendorOwner(vendorId) == request.auth.uid);
}
The menu security rule controls who can modify the menu items. isAdmin() condition allows admins to write to the menu. Otherwise, the user must be signed in and their UID must match the vendor's owner UID. signedIn() function checks whether the user is authenticated and vendorOwner(vendorId) retrieves the UID of vendor's owner. || means the either admin condition or vendor owner condition must be satisfied. This prevents students from modifying menu items.

2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?

In the users collection, users can read their own account information, while administrators can read all user documents. Users can create their own accounts with the student role and update their information without changing their role. In the vendors collection, everyone can read approved vendors, while administrators and vendor owners have additional access. Only administrators and the vendor owners can create or modify vendor documents. The menu collection can be read by everyone, but only administrators and the vendor owner can modify menu items. For the orders collection, students can read their own orders, while vendor owners can read orders belonging to their shops and administrators can read all orders. Students can create and cancel their own eligible orders or update their pickup time, while vendor owners can update the order status.

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

It only changes what users can see on the screen. A student could still try to modify a menu item using browser developer tools or by sending a request directly through the Firebase SDK. This means the frontend should not be treated as the main security system. Firestore Security Rules provide the actual protection because Firebase checks every database request before allowing it. In menu rule, only an administrator or the signed-in owner of the vendor is allowed to modify menu items. Since a student does not meet either condition, Firestore rejects the update with a permission-denied error.
