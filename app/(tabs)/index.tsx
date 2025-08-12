import { HelloWave } from "@/components/HelloWave";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Image } from "expo-image";
import { useSQLiteContext } from "expo-sqlite";
import { Button, StyleSheet } from "react-native";
import {
  addChannel,
  addEphKey,
  addGroup,
  addKey,
  addMessage,
  addUser,
} from "../../sqlite/add.js";
import {
  dropAllTable,
  dropTable,
  getAllUsers,
  getChannels,
  getEphKeys,
  getGroups,
  getKeys,
  getMessages,
  getTables,
} from "../../sqlite/index.js";

export default function HomeScreen() {
  const db = useSQLiteContext();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome!</ThemedText>
        <HelloWave />
      </ThemedView>

      <Button
        title="Save getPrivateGroups"
        onPress={async () => {
          const getPrivateGroups = [
            {
              user: {
                id: "1",
                lid: "1968385e-97e5-54bc-a178-8577b219c8c0",
                avatar: "no-link",
                email: "batu1sh@yahoo.com",
                name: "Bataa1",
                phone: "99111111",
                __typename: "User",
              },
              group: {
                id: 1,
                channelId: 1,
                createdAt: "1749285893000",
                name: "private",
                __typename: "Group",
              },
              keys: {
                id: "1",
                IdPubKey:
                  "7832acca034e57bde42724f1fddbdbc0d92452689edf40999142351048a0d012",
                Signature:
                  "134094C110642A5DE5792164994933D1698D148F795EBAFE0E182FD77BE56055EAEBAD3F2E336A83FDC45234DF9D5B38C39B561701906E1665D5B49C10782A0F",
                SignaturePubKey:
                  "2d58ad1602a986350975ab732173c2e484f203b3c10b319429dbe83137097be9",
                SpPubKey:
                  "20ce3f57f7c14895fef100df30a351f6417382d0e026118f9ab7975035258fa0",
                __typename: "PublicKeys",
              },
              ephkey: {
                id: "1",
                userId: 1,
                ephkey:
                  "4c49bec506c4f0f56ca30ef09c67b6464e785cb7d6b5f6d12334f267b107d35a",
                __typename: "EphKey",
              },
            },
            {
              group: {
                id: 2,
                channelId: 2,
                createdAt: "1749285893000",
                name: "private",
                __typename: "Group",
              },
              user: {
                id: "2",
                lid: "2968385e-97e5-54bc-a178-8577b219c8c0",
                avatar: "no-link",
                email: "batu1sh@yahoo.com",
                name: "Bataa1",
                phone: "99111111",
                __typename: "User",
              },
              keys: {
                id: "2",
                IdPubKey:
                  "2832acca034e57bde42724f1fddbdbc0d92452689edf40999142351048a0d012",
                Signature:
                  "234094C110642A5DE5792164994933D1698D148F795EBAFE0E182FD77BE56055EAEBAD3F2E336A83FDC45234DF9D5B38C39B561701906E1665D5B49C10782A0F",
                SignaturePubKey:
                  "2d58ad1602a986350975ab732173c2e484f203b3c10b319429dbe83137097be9",
                SpPubKey:
                  "20ce3f57f7c14895fef100df30a351f6417382d0e026118f9ab7975035258fa0",
                __typename: "PublicKeys",
              },
              ephkey: {
                id: "2",
                userId: 2,
                ephkey:
                  "2c49bec506c4f0f56ca30ef09c67b6464e785cb7d6b5f6d12334f267b107d35a",
                __typename: "EphKey",
              },
            },
            {
              group: {
                id: 3,
                channelId: 3,
                createdAt: "1749285893000",
                name: "private",
                __typename: "Group",
              },
              user: {
                id: "3",
                lid: "3968385e-97e5-54bc-a178-8577b219c8c0",
                avatar: "no-link",
                email: "batu1sh@yahoo.com",
                name: "Bataa1",
                phone: "99111111",
                __typename: "User",
              },
              keys: {
                id: "3",
                IdPubKey:
                  "3832acca034e57bde42724f1fddbdbc0d92452689edf40999142351048a0d012",
                Signature:
                  "334094C110642A5DE5792164994933D1698D148F795EBAFE0E182FD77BE56055EAEBAD3F2E336A83FDC45234DF9D5B38C39B561701906E1665D5B49C10782A0F",
                SignaturePubKey:
                  "3d58ad1602a986350975ab732173c2e484f203b3c10b319429dbe83137097be9",
                SpPubKey:
                  "30ce3f57f7c14895fef100df30a351f6417382d0e026118f9ab7975035258fa0",
                __typename: "PublicKeys",
              },
              ephkey: {
                id: "3",
                userId: 3,
                ephkey:
                  "3c49bec506c4f0f56ca30ef09c67b6464e785cb7d6b5f6d12334f267b107d35a",
                __typename: "EphKey",
              },
            },
          ];

          getPrivateGroups.forEach(async (el) => {
            await addUser(db, el.user);
            await addKey(db, el.keys, el.user.id);
            await addEphKey(db, el.ephkey);
            await addGroup(db, el.group, el.user.id);
          });

          console.log("successfully setted ...");
        }}
      />

      <Button
        title="Add user"
        onPress={async () => {
          const data = {
            id: 123,
            lid: "lid23",
            name: "tester1",
            email: "test1@yahoo.com",
            phone: "99123123",
            role: "user",
            status: "active",
          };

          await addUser(db, data);
        }}
      />

      <Button
        title="Add message"
        onPress={async () => {
          const msg = {
            id: 1234,
            text: "text msg1",
            msgKey: "msgkey1",
            isInfo: 0,
            isFile: 0,
            isView: 0,
            isDeleted: 1,
            dm: 1,
            fileViewToken: "fileViewToken1",
          };

          await addMessage(db, msg);
        }}
      />

      <Button
        title="Add eph key"
        onPress={async () => {
          const data = {
            id: 321,
            ephkey: "eph key 1",
            createdAt: "today",
          };

          await addEphKey(db, data);
        }}
      />
      <Button
        title="Add key"
        onPress={async () => {
          const data = {
            id: 112313,
            userId: 2,
            identityKey: "identityKey key 1",
            signedPreKey: "signedPreKey 1",
            signature: "signature 1",
            signaturePubKey: "signaturePubKey 1",
            createdAt: "todayy",
          };

          await addKey(db, data);
        }}
      />
      <Button
        title="Add channel"
        onPress={async () => {
          const data = {
            id: 123,
            name: "test",
            dm: 0,
          };

          await addChannel(db, data);
        }}
      />

      <Button
        title="Add group"
        onPress={async () => {
          const data = {
            id: 123,
            name: "group",
            channelId: 1,
          };

          await addGroup(db, data);
        }}
      />

      <Button
        title="Get groups"
        onPress={async () => {
          const res = await getGroups(db);
          console.log("groups:", res);
        }}
      />

      <Button
        title="Get channels"
        onPress={async () => {
          const res = await getChannels(db);
          console.log("channels:", res);
        }}
      />

      <Button
        title="Get ephkeys"
        onPress={async () => {
          const res = await getEphKeys(db);
          console.log("ephkey:", res);
        }}
      />
      <Button
        title="Get keys"
        onPress={async () => {
          const res = await getKeys(db);
          console.log("keys:", res);
        }}
      />
      <Button
        title="Get users"
        onPress={async () => {
          const res = await getAllUsers(db);
          console.log("res", res);
        }}
      />

      <Button
        title="Get messages"
        onPress={async () => {
          const res = await getMessages(db);
          console.log("msgs:", res);
        }}
      />

      <Button
        title="Get tables"
        onPress={async () => {
          await getTables(db);
        }}
      />

      <Button
        title="Drop table"
        onPress={async () => {
          await dropTable(db, "channel");
        }}
      />
      <Button
        title="Drop all tables"
        onPress={async () => {
          await dropAllTable(db);
        }}
      />
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
