import React, { useState, useContext } from "react";
import { View, TextInput, Button, Alert, StyleSheet, Text } from "react-native";
import axios from "axios";
import { AuthContext } from "./AuthContext";

const BASE_URL = "http://10.1.15.246:9000/api/user";

export default function LoginScreen() {
  const { login } = useContext(AuthContext);
  const [nim, setNim] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        { nim, password },
        { headers: { authcode: "astratech@123" } }
      );

      if (res.data.code === 200 && res.data.data) {
        login(res.data.data);
      } else {
        Alert.alert("Login Gagal", res.data.message);
      }
    } catch (err) {
      Alert.alert("Error", "Tidak bisa konek ke server");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Attendance App</Text>
      <TextInput
        placeholder="NIM"
        value={nim}
        onChangeText={setNim}
        style={styles.input}
      />
      <TextInput
        placeholder="Password"
        value={password}
        secureTextEntry
        onChangeText={setPassword}
        style={styles.input}
      />
      <Button title="Login" onPress={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 10, marginBottom: 12 },
});