# Cómo consumir la API desde React Native

## 📱 URLs según el emulador

### Android Emulator

```javascript
const API_URL = 'http://10.0.2.2:3000';
```

### iOS Simulator

```javascript
const API_URL = 'http://localhost:3000';
// o también: 'http://127.0.0.1:3000'
```

### Dispositivo Físico

```javascript
// Usa la IP de tu Mac en la red local
// Para obtenerla: System Preferences -> Network
const API_URL = 'http://192.168.1.XXX:3000';
```

---

## 🔧 Ejemplo de servicio en React Native

### userService.js

```javascript
// Ajusta según tu emulador
const API_URL = 'http://10.0.2.2:3000'; // Android
// const API_URL = 'http://localhost:3000'; // iOS

export const userService = {
  // Registrar usuario
  async register(email, password, name) {
    try {
      const response = await fetch(`${API_URL}/users/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, name }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Error al registrar');
      }

      return await response.json();
    } catch (error) {
      console.error('Error en register:', error);
      throw error;
    }
  },

  // Login
  async login(email, password) {
    try {
      const response = await fetch(`${API_URL}/users/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Credenciales inválidas');
      }

      return await response.json();
    } catch (error) {
      console.error('Error en login:', error);
      throw error;
    }
  },

  // Obtener todos los usuarios
  async getAllUsers() {
    try {
      const response = await fetch(`${API_URL}/users`);

      if (!response.ok) {
        throw new Error('Error al obtener usuarios');
      }

      return await response.json();
    } catch (error) {
      console.error('Error en getAllUsers:', error);
      throw error;
    }
  },

  // Obtener un usuario por ID
  async getUserById(id) {
    try {
      const response = await fetch(`${API_URL}/users/${id}`);

      if (!response.ok) {
        throw new Error('Usuario no encontrado');
      }

      return await response.json();
    } catch (error) {
      console.error('Error en getUserById:', error);
      throw error;
    }
  },

  // Actualizar usuario
  async updateUser(id, data) {
    try {
      const response = await fetch(`${API_URL}/users/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Error al actualizar');
      }

      return await response.json();
    } catch (error) {
      console.error('Error en updateUser:', error);
      throw error;
    }
  },

  // Eliminar usuario
  async deleteUser(id) {
    try {
      const response = await fetch(`${API_URL}/users/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Error al eliminar usuario');
      }

      return true;
    } catch (error) {
      console.error('Error en deleteUser:', error);
      throw error;
    }
  },
};
```

---

## 📱 Ejemplo de uso en componentes

### LoginScreen.jsx

```javascript
import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { userService } from './services/userService';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }

    setLoading(true);
    try {
      const response = await userService.login(email, password);
      Alert.alert('Éxito', response.message);
      // Guardar datos del usuario, navegar, etc.
      console.log('Usuario:', response.user);
      navigation.navigate('Home');
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />
      <TextInput
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
      />
      <Button
        title={loading ? 'Cargando...' : 'Iniciar Sesión'}
        onPress={handleLogin}
        disabled={loading}
      />
    </View>
  );
}
```

### RegisterScreen.jsx

```javascript
import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { userService } from './services/userService';

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!email || !password || !name) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'La contraseña debe tener al menos 6 caracteres');
      return;
    }

    setLoading(true);
    try {
      const user = await userService.register(email, password, name);
      Alert.alert('Éxito', 'Usuario registrado correctamente');
      console.log('Usuario creado:', user);
      navigation.navigate('Login');
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Nombre"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />
      <TextInput
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
      />
      <Button
        title={loading ? 'Cargando...' : 'Registrarse'}
        onPress={handleRegister}
        disabled={loading}
      />
    </View>
  );
}
```

---

## 🚀 Cómo iniciar el servidor

```bash
# Desde la carpeta del backend
npm run start:dev
```

El servidor estará disponible en `http://localhost:3000`

---

## 🔍 Verificar conexión

Antes de usar la app, verifica que el servidor esté accesible:

### Desde el navegador

```
http://localhost:3000/users
```

### Desde terminal (para probar Android Emulator)

```bash
curl http://10.0.2.2:3000/users
```

---

## 📋 Endpoints disponibles

| Método | Endpoint          | Descripción               |
| ------ | ----------------- | ------------------------- |
| POST   | `/users/register` | Registrar usuario         |
| POST   | `/users/login`    | Iniciar sesión            |
| GET    | `/users`          | Listar todos los usuarios |
| GET    | `/users/:id`      | Obtener usuario por ID    |
| PATCH  | `/users/:id`      | Actualizar usuario        |
| DELETE | `/users/:id`      | Eliminar usuario          |

---

## 💡 Tips

1. **Android Emulator**: Siempre usa `10.0.2.2` en lugar de `localhost`
2. **iOS Simulator**: Puedes usar `localhost` directamente
3. **Errores de red**: Verifica que el servidor esté corriendo
4. **CORS**: Ya está habilitado en el backend
5. **Validación**: Los datos se validan automáticamente con class-validator

---

## 🐛 Troubleshooting

### Error: Network request failed

- Verifica que el servidor esté corriendo
- Usa la URL correcta según tu emulador
- En Android, verifica permisos de Internet en AndroidManifest.xml:
  ```xml
  <uses-permission android:name="android.permission.INTERNET" />
  ```

### Error: Connection refused

- El servidor no está corriendo, ejecuta `npm run start:dev`
- Firewall bloqueando el puerto 3000

### Error: Timeout

- La IP es incorrecta
- Para dispositivo físico, asegúrate de estar en la misma red WiFi
