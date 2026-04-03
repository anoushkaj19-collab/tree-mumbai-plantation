import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from './firebase'

function tsToIso(value) {
  if (value == null) return null
  if (typeof value === 'string') return value
  if (typeof value.toDate === 'function') return value.toDate().toISOString()
  return value
}

function normalizeEventDoc(d) {
  const data = d.data()
  const out = { id: d.id, ...data }
  if (data.date?.toDate) {
    out.date = data.date.toDate().toISOString().slice(0, 10)
  }
  return out
}

function normalizeRegistrationDoc(d) {
  const data = d.data()
  return {
    id: d.id,
    ...data,
    created_at: tsToIso(data.created_at),
  }
}

function normalizeGalleryDoc(d) {
  const data = d.data()
  return {
    id: d.id,
    ...data,
    created_at: tsToIso(data.created_at),
  }
}

export async function fetchEventsOrdered(max = 5) {
  const q = query(collection(db, 'events'), orderBy('date', 'asc'), limit(max))
  const snap = await getDocs(q)
  return snap.docs.map(normalizeEventDoc)
}

export async function fetchAllEventsOrdered() {
  const q = query(collection(db, 'events'), orderBy('date', 'asc'))
  const snap = await getDocs(q)
  return snap.docs.map(normalizeEventDoc)
}

export async function fetchEventById(id) {
  const ref = doc(db, 'events', id)
  const snap = await getDoc(ref)
  if (!snap.exists) return null
  return normalizeEventDoc(snap)
}

export async function fetchRegistrationsForEvent(eventId) {
  const q = query(collection(db, 'registrations'), where('event_id', '==', eventId))
  const snap = await getDocs(q)
  const rows = snap.docs.map(normalizeRegistrationDoc)
  rows.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
  return rows
}

export async function fetchAllRegistrations() {
  const snap = await getDocs(collection(db, 'registrations'))
  return snap.docs.map(normalizeRegistrationDoc)
}

export async function insertRegistration({ eventId, name, email, phone }) {
  const payload = {
    event_id: eventId,
    name,
    email: email || null,
    phone: phone || null,
    created_at: serverTimestamp(),
  }
  const ref = await addDoc(collection(db, 'registrations'), payload)
  return {
    id: ref.id,
    event_id: eventId,
    name,
    email: email || null,
    phone: phone || null,
    created_at: new Date().toISOString(),
  }
}

export async function fetchGalleryItems() {
  const q = query(collection(db, 'gallery'), orderBy('created_at', 'desc'))
  const snap = await getDocs(q)
  return snap.docs.map(normalizeGalleryDoc)
}
