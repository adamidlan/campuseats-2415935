import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
  Timestamp,
  getDocs,
} from "firebase/firestore";
import { db } from "../firebase.js";

const list = (s) => s.docs.map((d) => ({ id: d.id, ...d.data() }));

// Every subscribe function returns an unsubscribe function for useEffect cleanup.
export function subscribeToVendors(onData, onError) {
  const q = query(collection(db, "vendors"), where("approved", "==", true));
  return onSnapshot(q, (s) => onData(list(s)), onError);
}

export function subscribeToMyVendor(uid, onData, onError) {
  const q = query(collection(db, "vendors"), where("ownerUid", "==", uid));
  return onSnapshot(q, (s) => onData(list(s)[0] ?? null), onError);
}

export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, "vendors", vendorId),
    (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    onError,
  );
}
// Menus are a subcollection: vendors/{vendorId}/menu/{itemId}
export function subscribeToMenu(vendorId, onData, onError) {
  // TODO 1: copy subscribeToVendors, but listen to collection(db, 'vendors', vendorId, 'menu')
  // Hint: map each doc to ({ id: d.id, vendorId, ...d.data() }) so the cart knowsthe vendor.
  return onSnapshot(
    collection(db, "vendors", vendorId, "menu"),
    (snapshot) =>
      onData(snapshot.docs.map((d) => ({ id: d.id, vendorId, ...d.data() }))),
    onError,
  );
}

export function subscribeToPendingVendors(onData, onError) {
  const q = query(collection(db, "vendors"), where("approved", "==", false));
  return onSnapshot(q, (s) => onData(list(s)), onError);
}
export function applyAsVendor(user, { name, location, openHours }) {
  return addDoc(collection(db, "vendors"), {
    name,
    location,
    openHours,
    isOpen: false,
    approved: false,
    ownerUid: user.uid,
    createdAt: serverTimestamp(),
  });
}

// Approve the stall AND make its owner a vendor: both or neither.
export async function approveVendor(vendor) {
  const batch = writeBatch(db);
  batch.update(doc(db, "vendors", vendor.id), { approved: true });
  batch.update(doc(db, "users", vendor.ownerUid), { role: "vendor" });
  await batch.commit();
}
export const setVendorOpen = (vendorId, isOpen) =>
  updateDoc(doc(db, "vendors", vendorId), { isOpen });
export async function addMenuItem(vendorId, item) {
  const ref = doc(collection(db, "vendors", vendorId, "menu"));
  await setDoc(ref, {
    ...item,
    photoUrl: item.photoUrl || null,
    available: true,
  });
}
export const setItemAvailable = (vendorId, itemId, available) =>
  updateDoc(doc(db, "vendors", vendorId, "menu", itemId), { available });
export const deleteMenuItem = (vendorId, itemId) =>
  deleteDoc(doc(db, "vendors", vendorId, "menu", itemId));

// One-off: copy public/api/vendors.json into Firestore. A batch writes all or nothing.
export async function seedDemoData(vendors) {
  const batch = writeBatch(db);
  for (const { menu, id, ...vendor } of vendors) {
    // Save vendor document
    batch.set(doc(db, "vendors", id), {
      ...vendor,
      approved: true,
      ownerUid: null,
    });

    for (const { id: itemId, isDailySpecial, ...item } of menu ?? []) {
      const menuData = {
        ...item,
        special: isDailySpecial ?? false,
      };

      if (isDailySpecial) {
        // Initial expiry: 10 PM today (Malaysia time)
        const expiry = new Date();
        expiry.setHours(22, 0, 0, 0);

        menuData.specialEndsAt = Timestamp.fromDate(expiry);
      }

      batch.set(doc(db, "vendors", id, "menu", itemId), menuData);
    }
  }
  await batch.commit();
}

// Set a menu item as today's Daily Special
export async function setDailySpecial(vendorId, itemId, endTime) {
  const batch = writeBatch(db);

  // Remove the Daily Special status from other menu items
  const menuRef = collection(db, "vendors", vendorId, "menu");
  const snapshot = await getDocs(menuRef);

  snapshot.docs.forEach((menuDoc) => {
    batch.update(menuDoc.ref, {
      special: menuDoc.id === itemId,
      specialEndsAt:
        menuDoc.id === itemId ? Timestamp.fromDate(new Date(endTime)) : null,
    });
  });

  await batch.commit();
}
