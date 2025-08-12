export const getPrivateGroupByUserId = async (db, userId) => {
  return await db.getAllAsync(`SELECT u.*, g.*, k.*, e.*
    FROM user u
    LEFT JOIN 'group' g ON g.userId = u.id
    LEFT JOIN key k ON k.userId = u.id
    LEFT JOIN ephkey e ON e.userId = u.id
    WHERE u.id = ${userId};`);
};
