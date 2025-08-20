# Socket.IO Chat Server

This is a simple chat server built with **Express** and **Socket.IO**.
It lets users join chat rooms (inboxes), send messages, show typing/online status, and leave rooms.

Authentication is optional — if enabled, users need to connect with a token.

---

## Features

* Join and leave chat rooms (inboxes)
* Send and receive messages in real-time
* Broadcast typing/online status
* Basic token-based authentication (no real verification, just treats the token as the username)

---

## Setup

Clone the project and install dependencies:

```bash
git clone https://github.com/kisshan0/realtime-messaging.git
cd realtime-messaging
yarn install
```

Make a `.env` file in the root:

```env
PORT=3000
AUTH_ENABLED=1
```

---

## Running the server

```bash
npm run start
```

Server runs on:

```
http://localhost:3000
```

---

## Authentication

When auth is enabled, the server expects a token.
You can send it in two ways:

1. **With a Socket.IO client:**

   ```js
   import { io } from "socket.io-client";

   const socket = io("http://localhost:3000", {
     auth: { token: "alice" }
   });
   ```

2. **As a query param (good for Postman/WebSocket testing):**

   ```
   ws://localhost:3000/socket.io/?EIO=4&transport=websocket&token=alice
   ```

---

## Events

### Join a room (inbox)

```js
socket.emit("join-inbox", { inboxId: "room1" });
```

Broadcast to the room:

```json
{ "inboxId": "room1", "status": "joined", "sender": "alice" }
```

---

### Send a message

```js
socket.emit("send-message", { inboxId: "room1", message: "Hello!" });
```

Broadcast:

```json
{ "inboxId": "room1", "message": "Hello!", "sender": "alice" }
```

---

### Send a status (typing, online, etc.)

```js
socket.emit("status", { inboxId: "room1", status: "typing" });
```

Broadcast:

```json
{ "inboxId": "room1", "status": "typing", "sender": "alice" }
```

---

### Leave a room

```js
socket.emit("leave-inbox", { inboxId: "room1" });
```

Broadcast:

```json
{ "inboxId": "room1", "status": "left", "sender": "alice" }
```