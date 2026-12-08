# SwiftParcel Courier Booking & Tracking System

## 1. Setup & Run Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (local instance or MongoDB Atlas)

### MongoDB Setup
1. Start MongoDB locally or create a MongoDB Atlas cluster.
2. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI`, `JWT_SECRET`, and `PORT`:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/swiftparcel
   JWT_SECRET=your_jwt_secret_key_here
   PORT=5000
   ```
3. Seed the initial 3 hubs (including one non-operational hub):
   ```bash
   cd backend
   npm install
   node seed.js
   ```
4. To create an agent account, register a customer via `POST /api/v1/auth/register` and update `role` to `'agent'` directly in MongoDB (`Customer` collection) using Compass or `mongosh`:
   ```js
   db.Customer.updateOne({ email: "agent@example.com" }, { $set: { role: "agent" } })
   ```

### Backend Run Instructions
```bash
cd backend
npm install
npm start
```
(Or `node server.js` — runs on `http://localhost:5000` by default.)

### Frontend Run Instructions
1. Copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_URL=http://localhost:5000`.
2. Start the development server or build for production:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Production build:
   ```bash
   npm run build
   ```

---

## 2. Lazy Loading Bundle Size Comparison (Task 2)

Measured from `npm run build` (`vite build`):

| Build Configuration | Main JS Bundle (`index-*.js`) | Lazy Chunk (`AgentPanel-*.js`) |
|---|---|---|
| Before lazy loading (eager import) | 174.90 kB (gzip: 56.71 kB) | — |
| After lazy loading (`React.lazy` + `Suspense`) | 175.99 kB (gzip: 57.26 kB) | 0.29 kB (gzip: 0.22 kB) |

---

## 3. Richardson Maturity Model Level (Task 3)

This API reaches **Richardson Maturity Model Level 2**.
It exposes distinct resource URIs (`/api/v1/auth`, `/api/v1/hubs`, `/api/v1/parcels`) and uses standard HTTP methods (`POST`, `GET`, `PATCH`) together with meaningful HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`), without Level 3 HATEOAS hypermedia links in responses.

---

## 4. Hub Caching Response-Time Evidence (Task 5b)

Record 3 `MISS` (first request / after `PATCH /api/v1/hubs/:id` invalidation) and 3 `HIT` response times for `GET /api/v1/hubs` in Postman:

| Request # | `X-Cache: MISS` (ms) | `X-Cache: HIT` (ms) |
|---|---|---|
| 1 | _record in Postman_ | _record in Postman_ |
| 2 | _record in Postman_ | _record in Postman_ |
| 3 | _record in Postman_ | _record in Postman_ |
| **Average** | _avg MISS ms_ | _avg HIT ms_ |

**Interpretation:** Cache `HIT` responses are substantially faster than `MISS` responses because `node-cache` serves the serialized hub list directly from RAM instead of querying and transferring documents from MongoDB on every request.

---

## 5. Horizontal Scaling Analysis (Task 5d)

When running 3 backend instances behind a load balancer, an in-process `node-cache` becomes inconsistent because each instance maintains its own separate memory—an agent calling `PATCH /api/v1/hubs/:id` only invalidates the cache on the instance that handled that request, leaving the other 2 instances serving stale hub data until their 60-second TTL expires. Similarly, an in-process `EventEmitter` only dispatches events inside the single Node.js process where the booking occurred, so listeners cannot be scaled independently or survive a process restart without losing pending notifications. To keep backend instances **stateless** and interchangeable behind a load balancer, replace `node-cache` with a shared external cache such as **Redis**, and replace the in-process `EventEmitter` with a distributed message broker or queue such as **Redis Pub/Sub, BullMQ, or RabbitMQ**.
