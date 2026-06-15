# Architecture Questions

### 1. What happens if 1 million users visit the website at the same time, and how would you scale to support it?

Handling 1 million concurrent users requires smart architecture, not just a single powerful server. Here is how I would scale the system to prevent crashes and ensure smooth operation:

- **Horizontal Scaling:** I would deploy the Spring Boot backend across multiple medium-sized servers instead of relying on one massive server. This shares the load and ensures that if one server fails, others keep the system running.
- **Load Balancer:** With multiple servers running, a Load Balancer (like NGINX or AWS ALB) acts as a "traffic controller." It intelligently distributes incoming user requests across all available servers based on their current load, removing broken servers from the rotation automatically.
- **Caching:** Instead of querying the PostgreSQL database for every single contract view, I would implement caching using **Redis**. Popular or frequently accessed data is stored in fast memory (RAM), making responses up to 100x faster and drastically reducing database strain.
- **Content Delivery Network (CDN):** For the Next.js frontend, static assets (images, CSS, JS bundles) would be served via a CDN (like Cloudflare or AWS CloudFront). The CDN keeps copies of the UI worldwide, so users download the site from a server physically close to them, minimizing delay.
- **Queue and Asynchronous Processing:** Not everything needs to happen instantly. Heavy tasks (like generating massive contract PDF reports or sending batch emails) would be offloaded to a message queue (like RabbitMQ or Kafka) and processed in the background by dedicated worker nodes.
- **Auto Scaling & Health Checks:** Traffic fluctuates. I would configure Auto Scaling groups so that new servers spin up automatically when traffic spikes (e.g., during a big sale) and shut down when traffic drops to save costs. Constant health checks ensure the infrastructure is self-healing.
- **Rate Limiting & Security:** To protect against bots and DDoS attacks, I would implement Rate Limiting at the API Gateway level to block malicious users who send too many requests per second, keeping the service stable for real users.

### 2. How would you improve search performance?

While standard SQL `LIKE` queries work for smaller datasets, they become inefficient at scale.
- **Full-Text Search:** I would migrate the search functionality to PostgreSQL's native Full-Text Search capabilities (using `tsvector` and `tsquery`) which uses GiST or GIN indexes for much faster text querying.
- **Search Engine Integration:** For even larger datasets or complex search requirements (e.g., fuzzy matching, typo tolerance), I would integrate a dedicated search engine like **Elasticsearch** or Apache Solr, syncing data asynchronously via a message broker when a contract is created or updated.

### 3. How would you secure the APIs?

API security is critical, especially for a SaaS platform handling sensitive contracts.
- **Authentication:** Implement OAuth2 or JWT (JSON Web Tokens) based authentication. Clients must provide a valid token in the `Authorization: Bearer <token>` header to access the API.
- **HTTPS/TLS:** Enforce HTTPS everywhere to encrypt data in transit.
- **Input Validation:** Use Spring Boot Validation to strictly validate all incoming payloads against SQL injection and Cross-Site Scripting (XSS).
- **WAF (Web Application Firewall):** Deploy a WAF to filter out malicious web traffic and common exploit attempts before they even reach the backend servers.

### 4. How would you implement role-based access control?

Role-Based Access Control (RBAC) ensures users only access what they are permitted to.
- **Database Schema Updates:** Introduce `users`, `roles`, and `user_roles` tables. Alternatively, handle roles directly in the JWT payload if using an external Identity Provider (like Keycloak or Auth0).
- **Spring Security Integration:** Configure Spring Security to intercept requests and check roles.
  - Use annotations like `@PreAuthorize("hasRole('ADMIN')")` on controller methods.
  - For finer-grained control (e.g., a user can only view *their own* contracts), implement custom permission evaluators: `@PreAuthorize("@securityService.isOwner(authentication, #contractId)")`.

### 5. What improvements would you make before releasing this feature to production?

Before a production release, the following areas require attention:
- **CI/CD Pipeline:** Set up automated pipelines (e.g., GitHub Actions or GitLab CI) to run tests, perform linting, build Docker images, and deploy seamlessly to staging and production environments.
- **Observability & Monitoring:** Integrate tools like Prometheus for metrics monitoring (CPU, memory, request rates), and a centralized logging stack (like ELK or Datadog) to trace errors easily across distributed microservices.
- **Database Migrations:** Replace the hardcoded `init.sql` with a robust database migration tool like **Flyway** or **Liquibase** to version control database schema changes safely.
- **Comprehensive Testing:** Increase test coverage (unit, integration, and E2E using tools like Cypress or Playwright) and conduct routine security penetration testing.
