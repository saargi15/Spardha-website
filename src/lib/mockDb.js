import fs from 'fs';
import path from 'path';

const MOCK_DB_PATH = path.join(process.cwd(), 'mock_db.json');

// Initialize mock DB file if it doesn't exist
function initDb() {
  if (!fs.existsSync(MOCK_DB_PATH)) {
    const initialData = {
      users: [],
      events: [
        {
          _id: "evt_1",
          title: "National Student Leadership Bootcamp 2026",
          date: "2026-07-15",
          time: "10:00 AM - 4:00 PM",
          location: "Virtual & In-person (New Delhi)",
          description: "A comprehensive 1-day bootcamp designed to equip student leaders with core management, public speaking, and team building skills. Organized in collaboration with corporate leaders.",
          category: "Bootcamp",
          capacity: 500,
          registeredCount: 142,
          speakers: ["Dr. Ramesh K. (IIM Alumni)", "Meera Sen (HR Director at Tech Corp)"],
          image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80"
        },
        {
          _id: "evt_2",
          title: "Corporate Bridge: Mock Interview & Resume Workshop",
          date: "2026-08-05",
          time: "2:00 PM - 6:00 PM",
          location: "Online",
          description: "Get direct 1-on-1 feedback on your resume and participate in simulated HR and Technical interviews. Learn tips to crack top campus placement drives.",
          category: "Workshop",
          capacity: 200,
          registeredCount: 95,
          speakers: ["Amit Varma (Tech Lead)", "Sarah Joseph (Recruiting Head)"],
          image: "https://images.unsplash.com/photo-1521791136064-7986c2959213?auto=format&fit=crop&w=800&q=80"
        },
        {
          _id: "evt_3",
          title: "SPARDHA Career Fair 2026",
          date: "2026-09-20",
          time: "9:00 AM - 5:00 PM",
          location: "Pragati Maidan, Delhi",
          description: "Connect with over 50+ recruiting partners looking for dynamic college graduates, interns, and campus ambassadors. On-the-spot placement opportunities.",
          category: "Career Fair",
          capacity: 1000,
          registeredCount: 412,
          speakers: ["Industry Leaders"],
          image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80"
        }
      ],
      applications: [],
      certificates: [
        {
          _id: "CERT-SP-2026-001",
          studentName: "Aarav Mehta",
          programName: "National Student Leadership Bootcamp 2026",
          dateIssued: "2026-06-10",
          grade: "Outstanding",
          verifyUrl: "/verify?id=CERT-SP-2026-001"
        },
        {
          _id: "CERT-SP-2026-002",
          studentName: "Ananya Sharma",
          programName: "Corporate Bridge: Mock Interview & Resume Workshop",
          dateIssued: "2026-06-12",
          grade: "A+",
          verifyUrl: "/verify?id=CERT-SP-2026-002"
        }
      ]
    };
    fs.writeFileSync(MOCK_DB_PATH, JSON.stringify(initialData, null, 2), 'utf-8');
  }
}

export function readData() {
  initDb();
  try {
    const data = fs.readFileSync(MOCK_DB_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading mock database:", error);
    return { users: [], events: [], applications: [], certificates: [] };
  }
}

export function writeData(data) {
  try {
    fs.writeFileSync(MOCK_DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error("Error writing mock database:", error);
    return false;
  }
}

export const mockDb = {
  // Collection operations
  find: (collectionName, filterFn = () => true) => {
    const db = readData();
    return db[collectionName]?.filter(filterFn) || [];
  },

  findOne: (collectionName, filterFn) => {
    const db = readData();
    return db[collectionName]?.find(filterFn) || null;
  },

  insertOne: (collectionName, document) => {
    const db = readData();
    if (!db[collectionName]) db[collectionName] = [];
    const newDoc = {
      _id: document._id || `${collectionName.slice(0, 3)}_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      ...document,
      createdAt: new Date().toISOString()
    };
    db[collectionName].push(newDoc);
    writeData(db);
    return newDoc;
  },

  updateOne: (collectionName, filterFn, updateFields) => {
    const db = readData();
    const index = db[collectionName]?.findIndex(filterFn);
    if (index !== -1 && index !== undefined) {
      db[collectionName][index] = {
        ...db[collectionName][index],
        ...updateFields,
        updatedAt: new Date().toISOString()
      };
      writeData(db);
      return db[collectionName][index];
    }
    return null;
  },

  deleteOne: (collectionName, filterFn) => {
    const db = readData();
    const index = db[collectionName]?.findIndex(filterFn);
    if (index !== -1 && index !== undefined) {
      const deleted = db[collectionName].splice(index, 1);
      writeData(db);
      return deleted[0];
    }
    return null;
  }
};
