export const userTable = `CREATE TABLE IF NOT EXISTS user (
      _id INTEGER PRIMARY KEY AUTOINCREMENT,
      id INTEGER UNIQUE NOT NULL,
      lid TEXT UNIQUE NOT NULL DEFAULT 'no-lid',
      __typename TEXT DEFAULT 'User',
      name TEXT NOT NULL DEFAULT 'no-name',
      email TEXT NOT NULL DEFAULT 'no-email',
      phone TEXT NOT NULL DEFAULT 'no-phone',
      role TEXT DEFAULT 'user',
      status TEXT DEFAULT 'active',
      resetPasswordToken TEXT DEFAULT 'undefined'
    );`;

export const messageTable = `CREATE TABLE IF NOT EXISTS message (
      _id INTEGER PRIMARY KEY AUTOINCREMENT,
      id INTEGER UNIQUE NOT NULL,
      text TEXT NOT NULL,
      msgKey TEXT NOT NULL,
      isInfo INTEGER DEFAULT 0,
      isFile INTEGER DEFAULT 0,
      isView INTEGER DEFAULT 0,
      isDeleted INTEGER DEFAULT 0,
      dm INTEGER DEFAULT 0,
      fileViewToken TEXT DEFAULT 'undefined'
    );`;
export const ephKeyTable = `
    CREATE TABLE IF NOT EXISTS ephkey (
      _id INTEGER PRIMARY KEY AUTOINCREMENT,
      id INTEGER UNIQUE NOT NULL,
      __typename TEXT DEFAULT 'EphKey',
      userId INTEGER UNIQUE DEFAULT 0,
      ephkey TEXT NOT NULL,
      createdAt TEXT DEFAULT '',
      FOREIGN KEY (userId) REFERENCES user(id)
    );`;

export const keyTable = `
    CREATE TABLE IF NOT EXISTS key (
      _id INTEGER PRIMARY KEY AUTOINCREMENT,
      id INTEGER UNIQUE NOT NULL,
      __typename TEXT DEFAULT 'PublicKeys',
      userId INTEGER UNIQUE DEFAULT 0,
      identityKey TEXT NOT NULL,
      signedPreKey TEXT NOT NULL,
      signature TEXT NOT NULL,
      signaturePubKey TEXT NOT NULL,
      createdAt TEXT DEFAULT '',
      FOREIGN KEY (userId) REFERENCES user(id)
    );`;
export const channelTable = `
    CREATE TABLE IF NOT EXISTS channel (
      _id INTEGER PRIMARY KEY AUTOINCREMENT,
      id INTEGER UNIQUE NOT NULL,
      name TEXT NOT NULL,
      dm INTEGER NOT NULL,
      createdAt TEXT DEFAULT '',
      updatedAt TEXT DEFAULT ''
    );`;

export const groupTable = `
    CREATE TABLE IF NOT EXISTS "group" (
      _id INTEGER PRIMARY KEY AUTOINCREMENT,
      id INTEGER UNIQUE NOT NULL,
      __typename TEXT DEFAULT 'Group',
      channelId INTEGER UNIQUE DEFAULT 0,
      userId INTEGER DEFAULT 0,
      name TEXT NOT NULL,
      createdAt TEXT DEFAULT '',
      updatedAt TEXT DEFAULT '',
      FOREIGN KEY (channelId) REFERENCES channel(id),
      FOREIGN KEY (userId) REFERENCES user(id)
      
    );`;

export const masterKeyTable = `
    CREATE TABLE IF NOT EXISTS masterKey (
      _id INTEGER PRIMARY KEY AUTOINCREMENT,
      channelId INTEGER UNIQUE DEFAULT 0,
      masterKey TEXT,
      receiveMasterKey TEXT,
      FOREIGN KEY (channelId) REFERENCES channel(id)
    );`;

export const mainKeyTable = `
    CREATE TABLE IF NOT EXISTS mainKey (
      _id INTEGER PRIMARY KEY AUTOINCREMENT,
      channelId INTEGER UNIQUE DEFAULT 0,
      mainKey TEXT,
      receiveMainKey TEXT,
      FOREIGN KEY (channelId) REFERENCES channel(id)
    );`;
