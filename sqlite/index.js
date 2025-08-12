import * as SQLite from "expo-sqlite";
import {
  channelTable,
  ephKeyTable,
  groupTable,
  keyTable,
  mainKeyTable,
  masterKeyTable,
  messageTable,
  userTable,
} from "./tables";

export const initDb = async () => {
  const db = await SQLite.openDatabaseAsync("app.db");

  //
  await db.execAsync(`
    PRAGMA journal_mode = WAL; 
    PRAGMA foreign_keys = OFF;
   ${userTable}
   ${messageTable}
   ${ephKeyTable}
   ${keyTable}
   ${channelTable}
   ${groupTable}
   ${masterKeyTable}
   ${mainKeyTable}
  `);

  return db;
};

export const migrateDbIfNeeded = async (db) => {
  // await initDb();
};

export const getAllUsers = async (db) => {
  return await db.getAllAsync("SELECT * FROM user;");
};

export const getGroups = async (db) => {
  return await db.getAllAsync("SELECT * FROM 'group';");
};

export const getChannels = async (db) => {
  return await db.getAllAsync("SELECT * FROM channel;");
};

export const getEphKeys = async (db) => {
  return await db.getAllAsync("SELECT * FROM ephkey;");
};
export const getKeys = async (db) => {
  return await db.getAllAsync("SELECT * FROM key;");
};
export const getMessages = async (db) => {
  return await db.getAllAsync("SELECT * FROM message;");
};

export const getTables = async (db) => {
  const result = await db.getAllAsync(
    `SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';`
  );
  console.log(
    "Tables:",
    result.map((row) => row.name)
  );

  const tableName = "user";
  const columns = await db.getAllAsync(`PRAGMA table_info(${tableName});`);

  columns.forEach((col) => {
    console.log(
      `Name: ${col.name}, Type: ${col.type}, Not Null: ${col.notnull}, Default: ${col.dflt_value}`
    );
  });
};

export const dropTable = async (db, tableName) => {
  try {
    await db.runAsync(`DROP TABLE IF EXISTS ${tableName};`);
    console.log(`Table '${tableName}' dropped successfully.`);
  } catch (e) {
    console.error("Error dropping table:", e);
  }
};

export const dropAllTable = async (db) => {
  try {
    const tables = ["message", "ephkey", "key", "user", "channel", "'group'"];

    for (let i = 0; i < tables.length; i++) {
      await db.runAsync(`DROP TABLE IF EXISTS ${tables[i]};`);
      console.log(`Table '${tables[i]}' dropped successfully.`);
    }
  } catch (e) {
    console.error("Error dropping table:", e);
  }
};

export const jsonFormatter = () => {
  // const data = {
  //   __typename: "EphKey",
  //   _id: 1,
  //   channelId: 1,
  //   createdAt: "today",
  //   email: "batu1sh@yahoo.com",
  //   ephkey: "4c49bec506c4f0f56ca30ef09c67b6464e785cb7d6b5f6d12334f267b107d35a",
  //   id: 1,
  //   identityKey:
  //     "7832acca034e57bde42724f1fddbdbc0d92452689edf40999142351048a0d012",
  //   lid: "1968385e-97e5-54bc-a178-8577b219c8c0",
  //   name: "private",
  //   phone: "99111111",
  //   resetPasswordToken: "undefined",
  //   role: "user",
  //   signature:
  //     "134094C110642A5DE5792164994933D1698D148F795EBAFE0E182FD77BE56055EAEBAD3F2E336A83FDC45234DF9D5B38C39B561701906E1665D5B49C10782A0F",
  //   signaturePubKey:
  //     "2d58ad1602a986350975ab732173c2e484f203b3c10b319429dbe83137097be9",
  //   signedPreKey:
  //     "20ce3f57f7c14895fef100df30a351f6417382d0e026118f9ab7975035258fa0",
  //   status: "active",
  //   updatedAt: "",
  //   userId: 1,
  // };

  const data = {
    _id: 1,

    createdAt: "today",

    resetPasswordToken: "undefined",

    id: 1,

    role: "user",
    status: "active",
    updatedAt: "",
  };

  const user = {
    name: data.name,
    phone: data.phone,
    lid: data.lid,
    email: data.email,
  };

  const ephkey = {
    __typename: data.__typename,
    ephkey: data.ephkey,
    userId: data.userId,
  };

  const key = {
    identityKey:
      "7832acca034e57bde42724f1fddbdbc0d92452689edf40999142351048a0d012",
    signature:
      "134094C110642A5DE5792164994933D1698D148F795EBAFE0E182FD77BE56055EAEBAD3F2E336A83FDC45234DF9D5B38C39B561701906E1665D5B49C10782A0F",
    signaturePubKey:
      "2d58ad1602a986350975ab732173c2e484f203b3c10b319429dbe83137097be9",
    signedPreKey:
      "20ce3f57f7c14895fef100df30a351f6417382d0e026118f9ab7975035258fa0",
  };

  const group = {
    channelId: 1,
  };
};
