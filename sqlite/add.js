export const addMessage = async (db, data) => {
  try {
    await db.runAsync(
      "INSERT INTO message (id, text, msgKey, isInfo, isFile, isView, isDeleted, dm, fileViewToken) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);",
      [
        data.id,
        data.text,
        data.msgKey,
        data.isInfo,
        data.isFile,
        data.isView,
        data.isDeleted,
        data.dm,
        data.fileViewToken,
      ]
    );
  } catch (err) {
    console.log("err", err);
  }
};

export const addUser = async (db, data) => {
  try {
    await db.runAsync(
      "INSERT INTO user (id, lid, name, email, phone, role, status) VALUES (?, ?, ?, ?, ?, ?, ?);",
      [
        data.id,
        data.lid,
        data.name,
        data.email,
        data.phone,
        data?.role ?? "user",
        data?.status ?? "active",
      ]
    );
  } catch (err) {
    console.log("err", err);
  }
};

export const addEphKey = async (db, data) => {
  try {
    await db.runAsync(
      "INSERT INTO ephkey (id,userId, ephkey, createdAt) VALUES (?, ?, ?, ?);",
      [data.id, data.userId, data.ephkey, data.createdAt ?? "today"]
    );
  } catch (err) {
    console.log("err", err);
  }
};

export const addKey = async (db, data, userId) => {
  try {
    await db.runAsync(
      "INSERT INTO key (id, userId, identityKey, signedPreKey, signature, signaturePubKey) VALUES (?, ?, ?, ?, ?, ?);",
      [
        data.id,
        userId,
        data.IdPubKey,
        data.SpPubKey,
        data.Signature,
        data.SignaturePubKey,
      ]
    );
  } catch (err) {
    console.log("err", err);
  }
};

export const addGroup = async (db, data, userId) => {
  try {
    await db.runAsync(
      "INSERT INTO 'group' (id, userId, name, channelId) VALUES (?, ?, ?, ?);",
      [data.id, userId, data.name, data.channelId]
    );
  } catch (err) {
    console.log("err", err);
  }
};

export const addChannel = async (db, data) => {
  try {
    await db.runAsync("INSERT INTO channel (id, name, dm) VALUES (?, ?, ?);", [
      data.name,
      data.id,
      data.dm,
    ]);
  } catch (err) {
    console.log("err", err);
  }
};
