/* Auto-generated global search index */
window.EIA_SEARCH_INDEX = [
  {
    "type": "topic",
    "topic": "Apache Kafka",
    "chapter": "Topic Overview",
    "title": "Apache Kafka System Design Guide",
    "excerpt": "14 chapters covering KRaft, partitions, producers, consumers, ISR, EOS transactions, storage internals, and 68 interview Q&As.",
    "url": "topics/kafka/index.html",
    "keywords": "kafka distributed log kraft streaming event driven kip-848 share groups"
  },
  {
    "type": "chapter",
    "topic": "Kafka",
    "chapter": "Ch 01",
    "title": "Understanding Kafka",
    "excerpt": "Distributed commit log model, event streaming vs queues, and Kafka vs RabbitMQ/Redis/RPC.",
    "url": "topics/kafka/chapter-01.html",
    "keywords": "What is Apache Kafka? 1. What is it? Apache Kafka is a distributed, replicated, append-only commit log designed for high-throughput event streaming, durable message storage, and decoupled asynchronous data pipelines. 2. Why do we need it? Modern microservices generate massive streams of orders, payments, and user clicks. Point-to-point HTTP calls break under traffic spikes, while traditional queues delete messages after delivery and struggle to f"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 01",
    "title": "What is Apache Kafka?",
    "excerpt": "1. What is it? Apache Kafka is a distributed, replicated, append-only commit log designed for high-throughput event streaming, durable message storage, and decoupled asyn...",
    "url": "topics/kafka/chapter-01.html#ch1-what",
    "keywords": "1. What is it? Apache Kafka is a distributed, replicated, append-only commit log designed for high-throughput event streaming, durable message storage, and decoupled asynchronous data pipelines. 2. Why do we need it? Modern microservices generate massive streams of orders, payments, and user clicks. Point-to-point HTTP calls break under traffic spi"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 01",
    "title": "Why Was Kafka Created & What Problems Does It Solve?",
    "excerpt": "Kafka was originally built at LinkedIn around 2010–2011 to unify two separate worlds that traditional infrastructure failed to bridge: real-time messaging (which handled ...",
    "url": "topics/kafka/chapter-01.html#ch1-problems",
    "keywords": "Kafka was originally built at LinkedIn around 2010–2011 to unify two separate worlds that traditional infrastructure failed to bridge: real-time messaging (which handled low-latency events but couldn't buffer terabytes when downstream Hadoop jobs went down) and batch log aggregation (which handled volume but introduced hours of latency). Decoupling"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 01",
    "title": "Kafka vs. Traditional Queues, RabbitMQ, Redis Pub/Sub & Sync RPC",
    "excerpt": "In system design interviews, you are routinely asked \"Why Kafka here instead of RabbitMQ, Redis, or REST?\" The core architectural distinction is \"dumb broker, smart consu...",
    "url": "topics/kafka/chapter-01.html#ch1-vs",
    "keywords": "In system design interviews, you are routinely asked \"Why Kafka here instead of RabbitMQ, Redis, or REST?\" The core architectural distinction is \"dumb broker, smart consumer\" (Kafka) versus \"smart broker, dumb consumer\" (RabbitMQ/traditional MQs). Kafka vs. Traditional Message Queues (ActiveMQ, SQS): Traditional queues track per-message acknowledge"
  },
  {
    "type": "chapter",
    "topic": "Kafka",
    "chapter": "Ch 02",
    "title": "Kafka Architecture and Core Components",
    "excerpt": "Brokers, topics, partitions, producers, consumers, end-to-end flow, and ZooKeeper vs KRaft.",
    "url": "topics/kafka/chapter-02.html",
    "keywords": "Core Building Blocks Broker: A single Kafka server instance that receives messages from producers, assigns offsets, writes records to local disk segments, and serves fetch requests from consumers. Cluster: A group of brokers collaborating together (plus controllers) to store topics across multiple machines for horizontal scale and fault tolerance. Topic: A logical category or feed name to which records are published (e.g., orders.events , payment"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 02",
    "title": "Core Building Blocks",
    "excerpt": "Broker: A single Kafka server instance that receives messages from producers, assigns offsets, writes records to local disk segments, and serves fetch requests from consu...",
    "url": "topics/kafka/chapter-02.html#ch2-components",
    "keywords": "Broker: A single Kafka server instance that receives messages from producers, assigns offsets, writes records to local disk segments, and serves fetch requests from consumers. Cluster: A group of brokers collaborating together (plus controllers) to store topics across multiple machines for horizontal scale and fault tolerance. Topic: A logical cate"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 02",
    "title": "ZooKeeper vs. KRaft (Modern Kafka Metadata Architecture)",
    "excerpt": "1. What is it? KRaft (Kafka Raft) is Kafka's built-in Raft-based consensus protocol for managing cluster metadata (brokers, topics, partitions, ISR, configs) natively ins...",
    "url": "topics/kafka/chapter-02.html#ch2-kraft",
    "keywords": "1. What is it? KRaft (Kafka Raft) is Kafka's built-in Raft-based consensus protocol for managing cluster metadata (brokers, topics, partitions, ISR, configs) natively inside Kafka—completely replacing Apache ZooKeeper. 2. Why do we need it? Using ZooKeeper created a split-brain two-system deployment, slow controller failovers (reloading all metadat"
  },
  {
    "type": "chapter",
    "topic": "Kafka",
    "chapter": "Ch 03",
    "title": "Topics, Partitions and Ordering",
    "excerpt": "Partition scaling, key hashing, sticky partitioning, hot partitions, and sizing strategies.",
    "url": "topics/kafka/chapter-03.html",
    "keywords": "Why Partitions Exist & How They Enable Scalability 1. What is a Partition? An ordered, immutable shard of a topic. A topic with 12 partitions splits its data across 12 separate append-only logs distributed across brokers. 2. Why do we need them? A single machine has finite disk I/O, NIC bandwidth, and storage. Without partitions, a topic couldn't grow beyond one broker, and consumers couldn't process events in parallel. 3. How does scaling work? "
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 03",
    "title": "Why Partitions Exist & How They Enable Scalability",
    "excerpt": "1. What is a Partition? An ordered, immutable shard of a topic. A topic with 12 partitions splits its data across 12 separate append-only logs distributed across brokers....",
    "url": "topics/kafka/chapter-03.html#ch3-why",
    "keywords": "1. What is a Partition? An ordered, immutable shard of a topic. A topic with 12 partitions splits its data across 12 separate append-only logs distributed across brokers. 2. Why do we need them? A single machine has finite disk I/O, NIC bandwidth, and storage. Without partitions, a topic couldn't grow beyond one broker, and consumers couldn't proce"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 03",
    "title": "How Kafka Decides Which Partition Receives a Message",
    "excerpt": "When a producer sends a record, the default partitioner resolves the target partition in this exact priority order: Explicit Partition Specified: If the producer code exp...",
    "url": "topics/kafka/chapter-03.html#ch3-routing",
    "keywords": "When a producer sends a record, the default partitioner resolves the target partition in this exact priority order: Explicit Partition Specified: If the producer code explicitly passes a partition index, Kafka uses it directly. Message Has a Key ( key != null ): Kafka computes a deterministic murmur2(key) % num_partitions hash. Every message with t"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 03",
    "title": "Ordering Guarantees & Entity-Level Ordering",
    "excerpt": "Rule: Kafka guarantees strict FIFO ordering only within a single partition , never across multiple partitions of a topic. Why? Partitions live on different brokers across...",
    "url": "topics/kafka/chapter-03.html#ch3-ordering",
    "keywords": "Rule: Kafka guarantees strict FIFO ordering only within a single partition , never across multiple partitions of a topic. Why? Partitions live on different brokers across the network. Enforcing global ordering across 20 brokers would require a distributed lock or single global sequencer—destroying Kafka's throughput and availability. How to preserv"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 03",
    "title": "Hot Partitions & Skewed Data Distribution",
    "excerpt": "Suppose merchant_id is your partition key, and one mega-retailer generates 45% of all platform orders. That single partition (and the single broker + single consumer assi...",
    "url": "topics/kafka/chapter-03.html#ch3-hot",
    "keywords": "Suppose merchant_id is your partition key, and one mega-retailer generates 45% of all platform orders. That single partition (and the single broker + single consumer assigned to it) gets hammered while other partitions sit nearly idle. Mitigation 1 — Compound Keys / Salting: Append a bounded suffix like merchant_id + \"#\" + (hash(order_id) % 8) . Th"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 03",
    "title": "How to Choose the Number of Partitions",
    "excerpt": "Use a capacity-driven formula grounded in workload estimates and benchmarking rather than guessing: Let T = target topic throughput (MB/s or msgs/s), P = max throughput o...",
    "url": "topics/kafka/chapter-03.html#ch3-sizing",
    "keywords": "Use a capacity-driven formula grounded in workload estimates and benchmarking rather than guessing: Let T = target topic throughput (MB/s or msgs/s), P = max throughput of a single partition write (producer/broker), and C = max throughput of a single consumer instance (often the bottleneck due to DB writes or external API calls). Formula: Partition"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 03",
    "title": "Partition Reassignment & Cluster Scaling",
    "excerpt": "Adding a new broker does NOT automatically move existing partitions: Existing topics keep their partitions on the original brokers; only newly created topics/partitions p...",
    "url": "topics/kafka/chapter-03.html#ch3-reassignment",
    "keywords": "Adding a new broker does NOT automatically move existing partitions: Existing topics keep their partitions on the original brokers; only newly created topics/partitions place replicas on the new broker. Partition Reassignment: To rebalance load onto new brokers, operators run partition reassignment ( kafka-reassign-partitions.sh or automated tools "
  },
  {
    "type": "chapter",
    "topic": "Kafka",
    "chapter": "Ch 04",
    "title": "Producers and Message Publishing",
    "excerpt": "Batching, compression, acks=0/1/all, idempotent producers, PIDs, and broker failure handling.",
    "url": "topics/kafka/chapter-04.html",
    "keywords": "Producer Internal Workflow Calling send() on a Kafka producer is asynchronous and non-blocking (unless its memory buffer is full). Inside the client: Interceptors & Serialization: Optional interceptors inspect/enrich headers; serializers convert key and value objects into byte arrays. Partitioning: The partitioner selects the target partition (via key hash or sticky partitioner). RecordAccumulator (Buffering & Batching): Records aren't sent one-b"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 04",
    "title": "Producer Internal Workflow",
    "excerpt": "Calling send() on a Kafka producer is asynchronous and non-blocking (unless its memory buffer is full). Inside the client: Interceptors & Serialization: Optional intercep...",
    "url": "topics/kafka/chapter-04.html#ch4-workflow",
    "keywords": "Calling send() on a Kafka producer is asynchronous and non-blocking (unless its memory buffer is full). Inside the client: Interceptors & Serialization: Optional interceptors inspect/enrich headers; serializers convert key and value objects into byte arrays. Partitioning: The partitioner selects the target partition (via key hash or sticky partitio"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 04",
    "title": "Batching & Compression",
    "excerpt": "batch.size + linger.ms : The Sender sends a batch immediately once it hits batch.size , OR waits up to linger.ms (e.g., 5–20 ms) to accumulate more records. Setting linge...",
    "url": "topics/kafka/chapter-04.html#ch4-batching",
    "keywords": "batch.size + linger.ms : The Sender sends a batch immediately once it hits batch.size , OR waits up to linger.ms (e.g., 5–20 ms) to accumulate more records. Setting linger.ms > 0 trades a few milliseconds of latency for dramatically higher throughput and smaller network/disk overhead. Compression ( compression.type ): Applied to an entire batch at "
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 04",
    "title": "Acknowledgement Levels ( acks )",
    "excerpt": "Setting Behavior Latency Durability Risk When to Use acks=0 Fire-and-forget. Producer considers record sent as soon as it hits the socket buffer. Lowest High — silent los...",
    "url": "topics/kafka/chapter-04.html#ch4-acks",
    "keywords": "Setting Behavior Latency Durability Risk When to Use acks=0 Fire-and-forget. Producer considers record sent as soon as it hits the socket buffer. Lowest High — silent loss if broker crashes or rejects batch. Disposable metrics/clickstreams where speed beats 100% accuracy. acks=1 Leader writes to its local log (OS page cache) and immediately ACKs wi"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 04",
    "title": "Idempotent Producer & Sequence Numbers",
    "excerpt": "1. What is it? A producer mode ( enable.idempotence=true , default since Kafka 3.0) that guarantees retries never create duplicate records in a Kafka partition. 2. Why do...",
    "url": "topics/kafka/chapter-04.html#ch4-idempotence",
    "keywords": "1. What is it? A producer mode ( enable.idempotence=true , default since Kafka 3.0) that guarantees retries never create duplicate records in a Kafka partition. 2. Why do we need it? Suppose a broker commits a batch and sends the ACK, but the ACK packet drops on the network. The producer times out and retries. Without idempotence, the broker append"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 04",
    "title": "Failure Scenarios at the Producer",
    "excerpt": "What happens when a broker is unavailable? If a partition leader goes down, the producer receives NotLeaderOrFollowerException or a connection timeout. It refreshes clust...",
    "url": "topics/kafka/chapter-04.html#ch4-failures",
    "keywords": "What happens when a broker is unavailable? If a partition leader goes down, the producer receives NotLeaderOrFollowerException or a connection timeout. It refreshes cluster metadata from another healthy bootstrap/broker, discovers the newly elected leader, and automatically retries until delivery.timeout.ms expires. If the outage lasts longer than "
  },
  {
    "type": "chapter",
    "topic": "Kafka",
    "chapter": "Ch 05",
    "title": "Consumers and Consumer Groups",
    "excerpt": "Pull model, group scaling rules, Eager vs Cooperative Sticky vs KIP-848, Share Groups, and lag.",
    "url": "topics/kafka/chapter-05.html",
    "keywords": "Pull-Based Consumption & How Consumers Read Unlike RabbitMQ (where brokers push messages to subscribers), Kafka consumers pull messages using a continuous poll() loop. Why Pull Beats Push at Scale: A push broker can easily flood a slow consumer (causing OOMs or forced backpressure state on brokers). With pull, each consumer pulls only as fast as it can process, naturally creating backpressure. Pull also lets consumers batch-fetch thousands of mes"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 05",
    "title": "Pull-Based Consumption & How Consumers Read",
    "excerpt": "Unlike RabbitMQ (where brokers push messages to subscribers), Kafka consumers pull messages using a continuous poll() loop. Why Pull Beats Push at Scale: A push broker ca...",
    "url": "topics/kafka/chapter-05.html#ch5-pull",
    "keywords": "Unlike RabbitMQ (where brokers push messages to subscribers), Kafka consumers pull messages using a continuous poll() loop. Why Pull Beats Push at Scale: A push broker can easily flood a slow consumer (causing OOMs or forced backpressure state on brokers). With pull, each consumer pulls only as fast as it can process, naturally creating backpressur"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 05",
    "title": "Consumer Groups, Partition Assignment & Scaling Rules",
    "excerpt": "A Consumer Group combines two messaging models in one mechanism: Queue / Load Balancing (standard Consumer Groups): In a standard consumer group, each partition is owned ...",
    "url": "topics/kafka/chapter-05.html#ch5-groups",
    "keywords": "A Consumer Group combines two messaging models in one mechanism: Queue / Load Balancing (standard Consumer Groups): In a standard consumer group, each partition is owned by at most one consumer in the group at a time. Add consumers to scale processing—up to the number of partitions. (To let multiple consumers process the same partition concurrently"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 05",
    "title": "Group Coordinator & Consumer Rebalancing",
    "excerpt": "Rebalancing is the process of reassigning partitions among consumers whenever group membership changes (a consumer joins, leaves, crashes, or topic partitions increase). ...",
    "url": "topics/kafka/chapter-05.html#ch5-rebalance",
    "keywords": "Rebalancing is the process of reassigning partitions among consumers whenever group membership changes (a consumer joins, leaves, crashes, or topic partitions increase). Group Coordinator: One Kafka broker (selected by hashing group.id onto __consumer_offsets ) manages heartbeats, membership, and offset commits for that group. Crash Detection (Two "
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 05",
    "title": "Rebalance Strategies at a Conceptual Level",
    "excerpt": "Range / RoundRobin (Eager): Stop-the-world. Every consumer revokes all partitions before reassignment. Causes brief processing spikes and lag across the entire group duri...",
    "url": "topics/kafka/chapter-05.html#ch5-strategies",
    "keywords": "Range / RoundRobin (Eager): Stop-the-world. Every consumer revokes all partitions before reassignment. Causes brief processing spikes and lag across the entire group during rolling Kubernetes deployments. Cooperative Sticky ( CooperativeStickyAssignor — Classic Protocol): A two-phase incremental strategy within the classic consumer protocol. Consum"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 05",
    "title": "Consumer Offset Management & Replay Mechanics",
    "excerpt": "Current Position vs. Committed Offset: A consumer tracks two distinct offsets per partition—its in-memory current position (next record to fetch/return on poll() ) and it...",
    "url": "topics/kafka/chapter-05.html#ch5-offsets",
    "keywords": "Current Position vs. Committed Offset: A consumer tracks two distinct offsets per partition—its in-memory current position (next record to fetch/return on poll() ) and its durable committed offset persisted in __consumer_offsets . On crash or rebalance, a new owner resumes from the last committed offset, meaning any records processed between the la"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 05",
    "title": "Consumer Lag & Scaling Beyond Partition Count",
    "excerpt": "Consumer Lag = Log End Offset (latest produced) - Committed Offset (last processed) . Persistent growing lag means consumers are slower than producers. How to scale consu...",
    "url": "topics/kafka/chapter-05.html#ch5-lag",
    "keywords": "Consumer Lag = Log End Offset (latest produced) - Committed Offset (last processed) . Persistent growing lag means consumers are slower than producers. How to scale consumers: First, scale instances up to num_partitions . If you are already at 1 consumer per partition and still lagging (e.g., due to slow external HTTP calls), you can either: (a) op"
  },
  {
    "type": "chapter",
    "topic": "Kafka",
    "chapter": "Ch 06",
    "title": "Replication and Fault Tolerance",
    "excerpt": "Leader/follower replication, ISR, High Watermark, min.insync.replicas, KIP-966 ELR, and failover.",
    "url": "topics/kafka/chapter-06.html",
    "keywords": "Why Replication Exists & Leader/Follower Mechanics Hardware fails. Disks die, VMs restart, and availability zones lose connectivity. Kafka achieves fault tolerance by replicating every partition across multiple brokers (typically Replication Factor = 3 , placed across different racks or availability zones). Leader Replica: Exactly one replica per partition is the Leader. All producer writes and (by default) consumer reads go to the Leader. (Kafka"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 06",
    "title": "Why Replication Exists & Leader/Follower Mechanics",
    "excerpt": "Hardware fails. Disks die, VMs restart, and availability zones lose connectivity. Kafka achieves fault tolerance by replicating every partition across multiple brokers (t...",
    "url": "topics/kafka/chapter-06.html#ch6-why",
    "keywords": "Hardware fails. Disks die, VMs restart, and availability zones lose connectivity. Kafka achieves fault tolerance by replicating every partition across multiple brokers (typically Replication Factor = 3 , placed across different racks or availability zones). Leader Replica: Exactly one replica per partition is the Leader. All producer writes and (by"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 06",
    "title": "In-Sync Replicas (ISR) & Replication Visibility (LEO, HW, LSO)",
    "excerpt": "The ISR is the subset of replicas (including the Leader) that the Leader considers alive and sufficiently caught up within replica.lag.time.max.ms (default 30 seconds in ...",
    "url": "topics/kafka/chapter-06.html#ch6-isr",
    "keywords": "The ISR is the subset of replicas (including the Leader) that the Leader considers alive and sufficiently caught up within replica.lag.time.max.ms (default 30 seconds in Apache Kafka, configurable per broker). Active Fetching vs. Lag Timeout: replica.lag.time.max.ms is not a fixed offset-lag cap—a follower actively fetching during a sudden producer"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 06",
    "title": "acks=all + min.insync.replicas : The Golden Durability Pair",
    "excerpt": "1. What is it? min.insync.replicas is a broker/topic config specifying the minimum number of replicas that must be in the ISR for a producer write with acks=all to succee...",
    "url": "topics/kafka/chapter-06.html#ch6-minisr",
    "keywords": "1. What is it? min.insync.replicas is a broker/topic config specifying the minimum number of replicas that must be in the ISR for a producer write with acks=all to succeed. 2. Why do we need it? Critical Interview Nuance: acks=all does not mean \"all 3 configured replicas.\" It means \"all replicas currently in the ISR .\" If both followers fail and th"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 06",
    "title": "Failure Scenarios & Kafka's Exact Response",
    "excerpt": "Failure Scenario What Happens Internally Client Impact Follower broker fails Leader removes dead follower from ISR after replica.lag.time.max.ms . Controller updates clus...",
    "url": "topics/kafka/chapter-06.html#ch6-failures",
    "keywords": "Failure Scenario What Happens Internally Client Impact Follower broker fails Leader removes dead follower from ISR after replica.lag.time.max.ms . Controller updates cluster metadata. Zero impact for consumers/producers if remaining ISR ≥ min.insync.replicas . Under-replicated partitions alert fires. Partition leader fails KRaft active controller i"
  },
  {
    "type": "chapter",
    "topic": "Kafka",
    "chapter": "Ch 07",
    "title": "Message Delivery Semantics",
    "excerpt": "At-most-once, at-least-once, Kafka Transactions (EOS), LSO, and external DB idempotency.",
    "url": "topics/kafka/chapter-07.html",
    "keywords": "Crucial Distinction: Exactly-Once Delivery vs. Exactly-Once Processing In interviews, clearly separate two things candidates often conflate: 1) Exactly-Once Delivery to Kafka (an idempotent/transactional producer ensures a record is written once into a Kafka topic without duplicates) vs. 2) Exactly-Once End-to-End Processing (a consumer reads a record, updates an external Postgres database or charges a credit card, and commits its offset—all with"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 07",
    "title": "The Three Delivery Semantics",
    "excerpt": "Semantic Meaning How It Happens in Practice Use Cases At-Most-Once Zero duplicates, but messages may be lost. Producer uses acks=0 or disables retries; OR consumer commit...",
    "url": "topics/kafka/chapter-07.html#ch7-three",
    "keywords": "Semantic Meaning How It Happens in Practice Use Cases At-Most-Once Zero duplicates, but messages may be lost. Producer uses acks=0 or disables retries; OR consumer commits offset before finishing processing (crashes mid-work). High-volume telemetry, sensor heartbeats, non-critical UI metrics. At-Least-Once (Industry Default) Aims to prevent message"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 07",
    "title": "How Kafka Transactions Work Internally",
    "excerpt": "Transactional Producer ( transactional.id ): A stable ID configured per producer instance/partition. On startup, the producer contacts the Transaction Coordinator broker,...",
    "url": "topics/kafka/chapter-07.html#ch7-tx",
    "keywords": "Transactional Producer ( transactional.id ): A stable ID configured per producer instance/partition. On startup, the producer contacts the Transaction Coordinator broker, which bumps the producer's epoch —immediately fencing off any stale \"zombie\" instance of the same producer still lingering after a GC pause or network split. Atomic Multi-Partitio"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 07",
    "title": "Why Exactly-Once Is Hard Across External Systems (Payment & Order Examples)",
    "excerpt": "Consider a Payment Consumer reading OrderPlaced , calling Stripe to charge $100, inserting a row into Postgres, and committing the Kafka offset. No distributed transactio...",
    "url": "topics/kafka/chapter-07.html#ch7-external",
    "keywords": "Consider a Payment Consumer reading OrderPlaced , calling Stripe to charge $100, inserting a row into Postgres, and committing the Kafka offset. No distributed transaction spans Kafka + Postgres + Stripe API! If the pod crashes after charging Stripe and updating Postgres, but before committing the Kafka offset, Kafka restarts the consumer at the ol"
  },
  {
    "type": "chapter",
    "topic": "Kafka",
    "chapter": "Ch 08",
    "title": "Retries and Dead Letter Queues",
    "excerpt": "Transient vs poison-pill errors, non-blocking retry topics, DLQs, and ordering trade-offs.",
    "url": "topics/kafka/chapter-08.html",
    "keywords": "Transient vs. Permanent Failures (and Poison Pills) When a consumer fails to process a record, blindly retrying forever is a classic production outage trigger. Always classify failures first: Transient Failures: Downstream database deadlock, HTTP 503 from Payment Gateway, temporary network timeout. Action: Retry with exponential backoff + jitter. Permanent Failures (Poison Messages): Corrupted JSON, missing required field, deserialization excepti"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 08",
    "title": "Transient vs. Permanent Failures (and Poison Pills)",
    "excerpt": "When a consumer fails to process a record, blindly retrying forever is a classic production outage trigger. Always classify failures first: Transient Failures: Downstream...",
    "url": "topics/kafka/chapter-08.html#ch8-types",
    "keywords": "When a consumer fails to process a record, blindly retrying forever is a classic production outage trigger. Always classify failures first: Transient Failures: Downstream database deadlock, HTTP 503 from Payment Gateway, temporary network timeout. Action: Retry with exponential backoff + jitter. Permanent Failures (Poison Messages): Corrupted JSON,"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 08",
    "title": "Retry Patterns & The Ordering vs. Throughput Dilemma",
    "excerpt": "Pattern 1 — Blocking In-Memory Retry: Consumer catches a transient error, sleeps briefly (e.g., 100 ms → 500 ms → 2s), and retries before polling again. Pros: Preserves s...",
    "url": "topics/kafka/chapter-08.html#ch8-patterns",
    "keywords": "Pattern 1 — Blocking In-Memory Retry: Consumer catches a transient error, sleeps briefly (e.g., 100 ms → 500 ms → 2s), and retries before polling again. Pros: Preserves strict partition ordering. Cons: Blocks every other key sharing that partition (Head-of-Line blocking). If total sleep exceeds max.poll.interval.ms (default 5 min), Kafka thinks the"
  },
  {
    "type": "chapter",
    "topic": "Kafka",
    "chapter": "Ch 09",
    "title": "Kafka Storage Internals",
    "excerpt": "Log segments, sparse indexes, retention vs log compaction, tombstones, page cache, and sendfile().",
    "url": "topics/kafka/chapter-09.html",
    "keywords": "Append-Only Log & Log Segments Physically, each partition is a directory on disk containing a sequence of Log Segment files (default 1 GB per segment). Only the newest segment (the Active Segment ) receives appends. Older segments are immutable and closed. Each segment consists of a .log file (actual records), a sparse .index file (maps relative offset → byte position every ~4 KB so Kafka binary-searches an index and scans linearly a tiny chunk i"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 09",
    "title": "Append-Only Log & Log Segments",
    "excerpt": "Physically, each partition is a directory on disk containing a sequence of Log Segment files (default 1 GB per segment). Only the newest segment (the Active Segment ) rec...",
    "url": "topics/kafka/chapter-09.html#ch9-log",
    "keywords": "Physically, each partition is a directory on disk containing a sequence of Log Segment files (default 1 GB per segment). Only the newest segment (the Active Segment ) receives appends. Older segments are immutable and closed. Each segment consists of a .log file (actual records), a sparse .index file (maps relative offset → byte position every ~4 K"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 09",
    "title": "Retention Policies, Log Compaction & Tombstones",
    "excerpt": "Delete Retention ( cleanup.policy=delete ): Removes closed segments once either retention.ms (default 7 days) or retention.bytes per partition is exceeded (whichever trig...",
    "url": "topics/kafka/chapter-09.html#ch9-retention",
    "keywords": "Delete Retention ( cleanup.policy=delete ): Removes closed segments once either retention.ms (default 7 days) or retention.bytes per partition is exceeded (whichever triggers first). Active segments are never deleted until rolled. Log Compaction ( cleanup.policy=compact ) & Hybrid ( compact,delete ): Retains at least the latest value for every uniq"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 09",
    "title": "Storage & Disk Capacity Sizing",
    "excerpt": "Capacity Formula: Total Cluster Disk = Compressed Daily Ingress × Retention Days × Replication Factor × 1.3 (headroom) . The ~30% headroom covers segment indexes ( .index...",
    "url": "topics/kafka/chapter-09.html#ch9-sizing",
    "keywords": "Capacity Formula: Total Cluster Disk = Compressed Daily Ingress × Retention Days × Replication Factor × 1.3 (headroom) . The ~30% headroom covers segment indexes ( .index / .timeindex ), metadata logs, uncommitted/compaction spikes, and OS filesystem safety margin (never let broker disks exceed ~75–80%). Worked Example: 100,000 events/sec × 1 KB ra"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 09",
    "title": "Why Kafka Is Blazingly Fast Despite Writing to Disk",
    "excerpt": "1. Sequential I/O Appending to the end of a file avoids mechanical disk seeks and plays cleanly to OS write-ahead coalescing and SSD controller wear/block alignment. Sequ...",
    "url": "topics/kafka/chapter-09.html#ch9-fast",
    "keywords": "1. Sequential I/O Appending to the end of a file avoids mechanical disk seeks and plays cleanly to OS write-ahead coalescing and SSD controller wear/block alignment. Sequential disk throughput can rival or exceed unoptimized random RAM access (~hundreds of MB/s to GB/s). 2. OS Page Cache Kafka deliberately avoids caching messages inside the JVM hea"
  },
  {
    "type": "chapter",
    "topic": "Kafka",
    "chapter": "Ch 10",
    "title": "Performance, Scalability and Production Challenges",
    "excerpt": "Consumer lag, rebalance storms, hot keys, claim-check pattern, Tiered Storage (KIP-405), and metrics.",
    "url": "topics/kafka/chapter-10.html",
    "keywords": "At Senior/Staff level, interviewers test how you diagnose and fix real production incidents—not just happy-path design. Every challenge below breaks down Cause → Identification → Fix → Trade-off . Core Production Challenges & Playbooks 1. Consumer Lag & Slow Consumers Causes: Downstream DB/API latency, under-partitioned topic capping consumer pods, synchronous single-record DB commits instead of batching, or frequent rebalances. Identify: Monitor"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 10",
    "title": "Core Production Challenges & Playbooks",
    "excerpt": "1. Consumer Lag & Slow Consumers Causes: Downstream DB/API latency, under-partitioned topic capping consumer pods, synchronous single-record DB commits instead of batchin...",
    "url": "topics/kafka/chapter-10.html#ch10-challenges",
    "keywords": "1. Consumer Lag & Slow Consumers Causes: Downstream DB/API latency, under-partitioned topic capping consumer pods, synchronous single-record DB commits instead of batching, or frequent rebalances. Identify: Monitor records-lag-max and consumer group offset velocity vs. producer write rate. Fix: Scale consumers up to partition count; batch DB upsert"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 10",
    "title": "Production Capacity Planning (Disk, Network & Partitions)",
    "excerpt": "Partition Count Estimation: Partitions ≥ max(Target Throughput / Single-Partition Write Throughput, Target Throughput / Single-Consumer Throughput) , keeping total replic...",
    "url": "topics/kafka/chapter-10.html#ch10-capacity",
    "keywords": "Partition Count Estimation: Partitions ≥ max(Target Throughput / Single-Partition Write Throughput, Target Throughput / Single-Consumer Throughput) , keeping total replicas per broker bounded and balanced across racks/AZs. Disk Capacity: Compressed Daily Bytes × Retention Days × RF × 1.3 (leaves ~25–30% headroom for index files, compaction bursts, "
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 10",
    "title": "Kafka Security & Multi-Tenant Isolation",
    "excerpt": "Encryption in Transit (TLS/SSL): Encrypts client-to-broker and inter-broker traffic; remember the trade-off that broker-terminated TLS disables OS sendfile() zero-copy, i...",
    "url": "topics/kafka/chapter-10.html#ch10-security",
    "keywords": "Encryption in Transit (TLS/SSL): Encrypts client-to-broker and inter-broker traffic; remember the trade-off that broker-terminated TLS disables OS sendfile() zero-copy, increasing broker CPU usage. Authentication vs. Authorization: Authentication (Who are you?): mTLS (client certificates), SASL/SCRAM-SHA-256/512 , or SASL/OAUTHBEARER (OIDC tokens)."
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 10",
    "title": "Must-Know Kafka Monitoring Metrics",
    "excerpt": "Layer Critical Metric Why It Matters Broker UnderReplicatedPartitions Any value > 0 means reduced fault tolerance; high risk of outage if another broker fails. Broker Off...",
    "url": "topics/kafka/chapter-10.html#ch10-metrics",
    "keywords": "Layer Critical Metric Why It Matters Broker UnderReplicatedPartitions Any value > 0 means reduced fault tolerance; high risk of outage if another broker fails. Broker OfflinePartitionsCount Must ALWAYS be 0. > 0 means at least one partition has no active leader (unavailable). Broker ActiveControllerCount Across cluster, should be 1 in KRaft active "
  },
  {
    "type": "chapter",
    "topic": "Kafka",
    "chapter": "Ch 11",
    "title": "Event-Driven Architecture and System Design",
    "excerpt": "Pub/sub vs event-carried state, Transactional Outbox + CDC, Schema Registry, and 5 blueprints.",
    "url": "topics/kafka/chapter-11.html",
    "keywords": "Core Event-Driven Concepts Event vs. Command: A Command ( ChargeCard ) is imperative, targeted at one specific service, and expects a response/rejection. An Event ( OrderPlaced ) is an immutable fact in the past tense—the producer broadcasts what happened without caring who reacts. Event Notification vs. Event-Carried State Transfer (ECST): Event Notification: Sends a thin payload ( {order_id: 123} ). Consumers call back to the Order Service API "
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 11",
    "title": "Core Event-Driven Concepts",
    "excerpt": "Event vs. Command: A Command ( ChargeCard ) is imperative, targeted at one specific service, and expects a response/rejection. An Event ( OrderPlaced ) is an immutable fa...",
    "url": "topics/kafka/chapter-11.html#ch11-eda",
    "keywords": "Event vs. Command: A Command ( ChargeCard ) is imperative, targeted at one specific service, and expects a response/rejection. An Event ( OrderPlaced ) is an immutable fact in the past tense—the producer broadcasts what happened without caring who reacts. Event Notification vs. Event-Carried State Transfer (ECST): Event Notification: Sends a thin p"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 11",
    "title": "Dual-Write Problem, Transactional Outbox & CDC",
    "excerpt": "The Problem: A service updates Postgres and then calls kafkaProducer.send() . If the pod crashes between DB commit and Kafka send (or Kafka fails after DB commit), the da...",
    "url": "topics/kafka/chapter-11.html#ch11-outbox",
    "keywords": "The Problem: A service updates Postgres and then calls kafkaProducer.send() . If the pod crashes between DB commit and Kafka send (or Kafka fails after DB commit), the database and Kafka become permanently out of sync! The Solution — Transactional Outbox Pattern: Inside a single local ACID database transaction , the service writes both the business"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 11",
    "title": "Schema Evolution & Schema Registry",
    "excerpt": "In distributed teams, producers and consumers deploy independently. Without schema contracts, adding or renaming a JSON field silently breaks downstream pipelines. A Sche...",
    "url": "topics/kafka/chapter-11.html#ch11-schema",
    "keywords": "In distributed teams, producers and consumers deploy independently. Without schema contracts, adding or renaming a JSON field silently breaks downstream pipelines. A Schema Registry is a separate companion service (not part of Kafka's native broker record format) that stores versioned schemas (Avro, Protobuf, JSON Schema) out-of-band—client seriali"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 11",
    "title": "5 Real-World Kafka Architectural Blueprints",
    "excerpt": "Diagram 11: E-Commerce Event-Driven Architecture — Click image to zoom Each domain owns its topic and publishes immutable facts keyed by order_id . Independent consumer g...",
    "url": "topics/kafka/chapter-11.html#ch11-examples",
    "keywords": "Diagram 11: E-Commerce Event-Driven Architecture — Click image to zoom Each domain owns its topic and publishes immutable facts keyed by order_id . Independent consumer groups isolate failures across Inventory, Payments, Order Saga, Notifications, and Analytics. 1. E-Commerce Order Processing: Architecture & Kafka Fit: Order Service persists PENDIN"
  },
  {
    "type": "chapter",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Kafka Interview Questions and Answers",
    "excerpt": "68 curated Fundamental, Intermediate, and Advanced interview Q&As with concise senior answers.",
    "url": "topics/kafka/chapter-12.html",
    "keywords": "Filter by difficulty or expand answers to drill concise whiteboard explanations alongside senior follow-ups. All (68) Fundamental (15) Intermediate (19) Advanced / Senior (34) Expand All Collapse All Q1. What is Apache Kafka, and how does it differ from a traditional message queue? Fundamental Interview-Ready Answer: Kafka is a distributed, replicated, append-only commit log platform for event streaming—not a destructive-read queue. Deep Dive: Tr"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q1. What is Apache Kafka, and how does it differ from a traditional message queue? Fundamental",
    "excerpt": "Interview-Ready Answer: Kafka is a distributed, replicated, append-only commit log platform for event streaming—not a destructive-read queue. Deep Dive: Traditional queue...",
    "url": "topics/kafka/chapter-12.html#qa-1",
    "keywords": "Interview-Ready Answer: Kafka is a distributed, replicated, append-only commit log platform for event streaming—not a destructive-read queue. Deep Dive: Traditional queues (like RabbitMQ or SQS) delete a message once a consumer acknowledges it and track per-message state on the broker. Kafka appends messages to immutab"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q2. What is a partition in Kafka and why is it fundamental? Fundamental",
    "excerpt": "Interview-Ready Answer: A partition is an ordered, immutable, append-only log shard of a topic, and it is Kafka's unit of ordering, replication, and parallelism. Deep Div...",
    "url": "topics/kafka/chapter-12.html#qa-2",
    "keywords": "Interview-Ready Answer: A partition is an ordered, immutable, append-only log shard of a topic, and it is Kafka's unit of ordering, replication, and parallelism. Deep Dive: Without partitions, a topic would live on a single broker disk and could only be read sequentially by one consumer thread. Splitting a topic into N"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q3. What is a consumer group? Fundamental",
    "excerpt": "Interview-Ready Answer: A consumer group is a logical team of consumer instances sharing the work of reading a topic, where each partition is assigned to at most one cons...",
    "url": "topics/kafka/chapter-12.html#qa-3",
    "keywords": "Interview-Ready Answer: A consumer group is a logical team of consumer instances sharing the work of reading a topic, where each partition is assigned to at most one consumer in that group. Deep Dive: Consumer groups unify queue-style load balancing and pub/sub broadcast. Within one group, partitions are divided among "
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q4. Why is Kafka so fast even though it persists messages to disk? Fundamental",
    "excerpt": "Interview-Ready Answer: Four reasons: sequential disk I/O, OS Page Cache (bypassing JVM heap), Linux zero-copy sendfile(), and end-to-end compressed batching. Deep Dive: ...",
    "url": "topics/kafka/chapter-12.html#qa-4",
    "keywords": "Interview-Ready Answer: Four reasons: sequential disk I/O, OS Page Cache (bypassing JVM heap), Linux zero-copy sendfile(), and end-to-end compressed batching. Deep Dive: Appending to log segments avoids random disk seeks. Writing to the OS Page Cache lets live tailing consumers read directly from RAM without JVM garbag"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q5. What is a Kafka offset? Fundamental",
    "excerpt": "Interview-Ready Answer: An offset is a monotonically increasing 64-bit integer assigned by the partition leader to each record, uniquely identifying its position within t...",
    "url": "topics/kafka/chapter-12.html#qa-5",
    "keywords": "Interview-Ready Answer: An offset is a monotonically increasing 64-bit integer assigned by the partition leader to each record, uniquely identifying its position within that partition. Deep Dive: Unlike broker-tracked message IDs in traditional queues, Kafka stores virtually zero per-message consumer state on brokers. "
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q6. Explain the roles of Broker, Cluster, and Controller. Fundamental",
    "excerpt": "Interview-Ready Answer: A broker is a single Kafka server storing partition logs; a cluster is a group of brokers; the active KRaft controller manages cluster metadata an...",
    "url": "topics/kafka/chapter-12.html#qa-6",
    "keywords": "Interview-Ready Answer: A broker is a single Kafka server storing partition logs; a cluster is a group of brokers; the active KRaft controller manages cluster metadata and leader elections. Deep Dive: Producers and consumers connect directly to partition leader brokers for data traffic, while the KRaft controller quoru"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q7. What are the three producer acks levels? Fundamental",
    "excerpt": "Interview-Ready Answer: acks=0 (fire-and-forget), acks=1 (leader local write only), and acks=all / -1 (leader + all in-sync replicas). Deep Dive: acks=0 gives lowest late...",
    "url": "topics/kafka/chapter-12.html#qa-7",
    "keywords": "Interview-Ready Answer: acks=0 (fire-and-forget), acks=1 (leader local write only), and acks=all / -1 (leader + all in-sync replicas). Deep Dive: acks=0 gives lowest latency but risks silent loss. acks=1 survives network glitches once the leader writes to page cache, but loses data if the leader crashes before follower"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q8. Why does Kafka use pull-based consumption instead of push? Fundamental",
    "excerpt": "Interview-Ready Answer: Pull lets consumers control their own ingestion rate, prevents slow consumers from crashing, and enables efficient consumer-side batching. Deep Di...",
    "url": "topics/kafka/chapter-12.html#qa-8",
    "keywords": "Interview-Ready Answer: Pull lets consumers control their own ingestion rate, prevents slow consumers from crashing, and enables efficient consumer-side batching. Deep Dive: In a push model, brokers must track consumer capacity and risk overwhelming slow downstream services during traffic spikes. With pull, consumers r"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q9. What is the difference between Log Retention (delete) and Log Compaction? Fundamental",
    "excerpt": "Interview-Ready Answer: Delete retention purges old segments by time or size; log compaction keeps at least the latest value for every unique key indefinitely. Deep Dive:...",
    "url": "topics/kafka/chapter-12.html#qa-9",
    "keywords": "Interview-Ready Answer: Delete retention purges old segments by time or size; log compaction keeps at least the latest value for every unique key indefinitely. Deep Dive: Use delete retention (e.g., 7 days) for immutable event streams like clicks or orders. Use log compaction (cleanup.policy=compact) for state snapshot"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q10. Why did Kafka replace ZooKeeper with KRaft? Fundamental",
    "excerpt": "Interview-Ready Answer: To remove an external distributed system, speed up controller failovers to sub-second, eliminate metadata drift, and scale to millions of partitio...",
    "url": "topics/kafka/chapter-12.html#qa-10",
    "keywords": "Interview-Ready Answer: To remove an external distributed system, speed up controller failovers to sub-second, eliminate metadata drift, and scale to millions of partitions. Deep Dive: With ZooKeeper, Kafka operated two separate distributed systems, suffered slow cold-start failovers reloading metadata from ZK, and hit"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q11. What is Replication Factor (RF) and what is a typical production value? Fundamental",
    "excerpt": "Interview-Ready Answer: Replication Factor is the number of copies of each partition stored on different brokers; 3 is the standard production choice. Deep Dive: With RF=...",
    "url": "topics/kafka/chapter-12.html#qa-11",
    "keywords": "Interview-Ready Answer: Replication Factor is the number of copies of each partition stored on different brokers; 3 is the standard production choice. Deep Dive: With RF=3 (one leader and two followers ideally spread across 3 availability zones), the cluster tolerates 1 broker outage seamlessly without losing durabilit"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q12. What is an In-Sync Replica (ISR)? Fundamental",
    "excerpt": "Interview-Ready Answer: The ISR is the set of replicas (including the leader) that are alive and caught up with the leader's log within replica.lag.time.max.ms. Deep Dive...",
    "url": "topics/kafka/chapter-12.html#qa-12",
    "keywords": "Interview-Ready Answer: The ISR is the set of replicas (including the leader) that are alive and caught up with the leader's log within replica.lag.time.max.ms. Deep Dive: If a follower crashes or falls behind beyond replica.lag.time.max.ms (default 30s), the leader drops it from the ISR. Only ISR members count toward "
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q13. What is Consumer Lag and why does it matter? Fundamental",
    "excerpt": "Interview-Ready Answer: Consumer lag is the difference between a partition's Log End Offset and a consumer group's Committed Offset. Deep Dive: Growing lag means producer...",
    "url": "topics/kafka/chapter-12.html#qa-13",
    "keywords": "Interview-Ready Answer: Consumer lag is the difference between a partition's Log End Offset and a consumer group's Committed Offset. Deep Dive: Growing lag means producers are publishing faster than consumers can process. Beyond SLA delays, severe lag pushes consumers out of the OS Page Cache—forcing brokers to read ol"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q14. How does a producer decide which partition gets a message? Fundamental",
    "excerpt": "Interview-Ready Answer: Explicit partition override first, otherwise murmur2(key) % partitions if keyed, otherwise the Sticky Partitioner if keyless. Deep Dive: Keyed mes...",
    "url": "topics/kafka/chapter-12.html#qa-14",
    "keywords": "Interview-Ready Answer: Explicit partition override first, otherwise murmur2(key) % partitions if keyed, otherwise the Sticky Partitioner if keyless. Deep Dive: Keyed messages guarantee deterministic routing of all records with the same key to the same partition (until partition count changes). Keyless messages use the"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q15. When should you NOT use Kafka? Fundamental",
    "excerpt": "Interview-Ready Answer: Avoid Kafka for synchronous request-response RPCs, ad-hoc SQL querying, multi-MB binary blobs, or tiny workloads where a DB queue/SQS suffices. De...",
    "url": "topics/kafka/chapter-12.html#qa-15",
    "keywords": "Interview-Ready Answer: Avoid Kafka for synchronous request-response RPCs, ad-hoc SQL querying, multi-MB binary blobs, or tiny workloads where a DB queue/SQS suffices. Deep Dive: Kafka adds cluster operations and eventual consistency. If a user is waiting synchronously for login auth or inventory confirmation, use gRPC"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q16. How does Kafka maintain ordering, and what are its exact boundaries? Intermediate",
    "excerpt": "Interview-Ready Answer: Kafka guarantees strict FIFO ordering strictly within a single partition—never globally across partitions. Deep Dive: To preserve entity ordering ...",
    "url": "topics/kafka/chapter-12.html#qa-16",
    "keywords": "Interview-Ready Answer: Kafka guarantees strict FIFO ordering strictly within a single partition—never globally across partitions. Deep Dive: To preserve entity ordering (e.g., all events for an Order), use order_id as the partition key. Additionally, modern Kafka (enable.idempotence=true) ensures retries don't reorder"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q17. What happens internally when a consumer crashes? Intermediate",
    "excerpt": "Interview-Ready Answer: The Group Coordinator detects missed heartbeats (session.timeout.ms) or a stalled poll loop (max.poll.interval.ms), evicts the consumer, and trigg...",
    "url": "topics/kafka/chapter-12.html#qa-17",
    "keywords": "Interview-Ready Answer: The Group Coordinator detects missed heartbeats (session.timeout.ms) or a stalled poll loop (max.poll.interval.ms), evicts the consumer, and triggers a rebalance. Deep Dive: The crashed consumer's partitions are reassigned to healthy consumers in the group. Those consumers fetch the last committ"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q18. How does Kafka handle a partition leader broker failure? Intermediate",
    "excerpt": "Interview-Ready Answer: The KRaft controller detects the dead broker, selects an in-sync follower from the ISR as the new leader, increments the leader epoch, and pushes ...",
    "url": "topics/kafka/chapter-12.html#qa-18",
    "keywords": "Interview-Ready Answer: The KRaft controller detects the dead broker, selects an in-sync follower from the ISR as the new leader, increments the leader epoch, and pushes metadata updates. Deep Dive: Producers and consumers receive NotLeaderOrFollowerException or connection errors, automatically refresh metadata from he"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q19. Compare automatic vs. manual offset commits. Intermediate",
    "excerpt": "Interview-Ready Answer: Auto-commit commits polled offsets periodically on a timer; manual commit lets your application commit explicitly only after business processing f...",
    "url": "topics/kafka/chapter-12.html#qa-19",
    "keywords": "Interview-Ready Answer: Auto-commit commits polled offsets periodically on a timer; manual commit lets your application commit explicitly only after business processing finishes. Deep Dive: Auto-commit risks at-most-once loss (committing before a batch finishes processing, then crashing) or large duplicate windows. Man"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q20. How do retries work on the producer vs. the consumer? Intermediate",
    "excerpt": "Interview-Ready Answer: Producer retries happen automatically inside the client for transient broker/network errors; consumer retries are application-designed using backo...",
    "url": "topics/kafka/chapter-12.html#qa-20",
    "keywords": "Interview-Ready Answer: Producer retries happen automatically inside the client for transient broker/network errors; consumer retries are application-designed using backoff, pause(), or retry topics + DLQ. Deep Dive: Producers retry transient errors like NotLeaderOrFollowerException up to delivery.timeout.ms safely whe"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q21. What happens when you increase the partition count of an existing topic? Intermediate",
    "excerpt": "Interview-Ready Answer: New partitions are created empty and key hashing (hash(key) % N) changes immediately, breaking key affinity between old and new partitions. Deep D...",
    "url": "topics/kafka/chapter-12.html#qa-21",
    "keywords": "Interview-Ready Answer: New partitions are created empty and key hashing (hash(key) % N) changes immediately, breaking key affinity between old and new partitions. Deep Dive: Kafka does not migrate historical records from old partitions to new partitions. While old events for order-123 sit in Partition 1, new events fo"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q22. Explain Eager vs. Cooperative Sticky rebalancing and KIP-848. Intermediate",
    "excerpt": "Interview-Ready Answer: Eager pauses the entire group and revokes all partitions; Cooperative Sticky revokes only moving partitions; KIP-848 moves assignment to the broke...",
    "url": "topics/kafka/chapter-12.html#qa-22",
    "keywords": "Interview-Ready Answer: Eager pauses the entire group and revokes all partitions; Cooperative Sticky revokes only moving partitions; KIP-848 moves assignment to the broker for barrier-free incremental rebalances. Deep Dive: Classic eager assignors (Range/RoundRobin) cause stop-the-world pauses on every pod restart. Coo"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q23. Explain session.timeout.ms vs. max.poll.interval.ms. Intermediate",
    "excerpt": "Interview-Ready Answer: session.timeout.ms detects process/network death via background heartbeats; max.poll.interval.ms detects a hung application processing thread. Dee...",
    "url": "topics/kafka/chapter-12.html#qa-23",
    "keywords": "Interview-Ready Answer: session.timeout.ms detects process/network death via background heartbeats; max.poll.interval.ms detects a hung application processing thread. Deep Dive: A consumer runs a background heartbeat thread. Even if the main thread blocks for 10 minutes on a slow DB query, heartbeats keep succeeding—un"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q24. How do acks=all and min.insync.replicas interact? Intermediate",
    "excerpt": "Interview-Ready Answer: acks=all requires acknowledgment from every replica currently in the ISR; min.insync.replicas sets the minimum ISR size allowed before the leader ...",
    "url": "topics/kafka/chapter-12.html#qa-24",
    "keywords": "Interview-Ready Answer: acks=all requires acknowledgment from every replica currently in the ISR; min.insync.replicas sets the minimum ISR size allowed before the leader rejects writes. Deep Dive: Without min.insync.replicas >= 2, if two followers die and the ISR shrinks to 1 (just the leader), acks=all succeeds on 1 r"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q25. What is Unclean Leader Election and what is its trade-off? Intermediate",
    "excerpt": "Interview-Ready Answer: Allowing an out-of-sync follower to become partition leader when no ISR replica is available—trading durability/consistency for availability. Deep...",
    "url": "topics/kafka/chapter-12.html#qa-25",
    "keywords": "Interview-Ready Answer: Allowing an out-of-sync follower to become partition leader when no ISR replica is available—trading durability/consistency for availability. Deep Dive: When unclean.leader.election.enable=false (modern default), the partition stays offline until an ISR broker recovers, preserving committed data"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q26. What is the High Watermark (HW) vs. Log End Offset (LEO)? Intermediate",
    "excerpt": "Interview-Ready Answer: LEO is the next offset to be written on a replica; HW is the highest offset replicated across all replicas in the ISR. Deep Dive: When a leader ap...",
    "url": "topics/kafka/chapter-12.html#qa-26",
    "keywords": "Interview-Ready Answer: LEO is the next offset to be written on a replica; HW is the highest offset replicated across all replicas in the ISR. Deep Dive: When a leader appends offset 105, its LEO becomes 106, while HW remains 104 until all ISR followers fetch offset 105. Consumers are strictly restricted to reading up "
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q27. What is a tombstone message in Kafka? Intermediate",
    "excerpt": "Interview-Ready Answer: A record with a non-null key and a null value used to delete a key from a log-compacted topic. Deep Dive: During compaction, Kafka keeps the tombs...",
    "url": "topics/kafka/chapter-12.html#qa-27",
    "keywords": "Interview-Ready Answer: A record with a non-null key and a null value used to delete a key from a log-compacted topic. Deep Dive: During compaction, Kafka keeps the tombstone for delete.retention.ms (default 24h) so consumers and state stores can observe the deletion before the key is permanently garbage-collected from"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q28. How do Kafka producers balance throughput and latency? Intermediate",
    "excerpt": "Interview-Ready Answer: By tuning batch.size, linger.ms, and compression.type. Deep Dive: Setting linger.ms=0 sends small batches immediately for lowest latency at higher...",
    "url": "topics/kafka/chapter-12.html#qa-28",
    "keywords": "Interview-Ready Answer: By tuning batch.size, linger.ms, and compression.type. Deep Dive: Setting linger.ms=0 sends small batches immediately for lowest latency at higher CPU/network cost. Raising linger.ms (e.g., 10–20ms) and batch.size (64KB) lets the RecordAccumulator pack more messages per network request and achie"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q29. What is a Poison Pill message and how do you handle it? Intermediate",
    "excerpt": "Interview-Ready Answer: A malformed or permanently unprocessable record that crashes a consumer repeatedly in an infinite loop. Deep Dive: Without protection, a consumer ...",
    "url": "topics/kafka/chapter-12.html#qa-29",
    "keywords": "Interview-Ready Answer: A malformed or permanently unprocessable record that crashes a consumer repeatedly in an infinite loop. Deep Dive: Without protection, a consumer restarts, polls the same offset, crashes again, and stalls the entire partition forever. Prevent this by catching deserialization/validation errors ex"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q30. Explain Schema Registry compatibility modes (Backward, Forward, Full). Intermediate",
    "excerpt": "Interview-Ready Answer: Backward lets new consumers read old data; Forward lets old consumers read new data; Full guarantees both. Deep Dive: With Backward compatibility ...",
    "url": "topics/kafka/chapter-12.html#qa-30",
    "keywords": "Interview-Ready Answer: Backward lets new consumers read old data; Forward lets old consumers read new data; Full guarantees both. Deep Dive: With Backward compatibility (most common), you must upgrade consumers before producers so consumers understand newly added optional fields. With Forward, upgrade producers first."
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q31. What happens when consumers outnumber partitions? Intermediate",
    "excerpt": "Interview-Ready Answer: Extra consumers beyond the partition count sit completely idle with zero assigned partitions. Deep Dive: Kafka enforces a 1:1 maximum concurrency ...",
    "url": "topics/kafka/chapter-12.html#qa-31",
    "keywords": "Interview-Ready Answer: Extra consumers beyond the partition count sit completely idle with zero assigned partitions. Deep Dive: Kafka enforces a 1:1 maximum concurrency rule per partition within a consumer group to preserve per-partition ordering and simplify offset tracking. Idle consumers act only as hot standbys if"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q32. Why does Kafka avoid storing cached messages in the JVM heap? Intermediate",
    "excerpt": "Interview-Ready Answer: Storing gigabytes of message buffers on the JVM heap triggers long Stop-The-World garbage collection pauses that break heartbeats and replication....",
    "url": "topics/kafka/chapter-12.html#qa-32",
    "keywords": "Interview-Ready Answer: Storing gigabytes of message buffers on the JVM heap triggers long Stop-The-World garbage collection pauses that break heartbeats and replication. Deep Dive: Instead, Kafka delegates caching directly to the Linux OS Page Cache. Objects aren't duplicated in JVM memory, compact C-level OS page str"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q33. How does a consumer seek or replay historical events? Intermediate",
    "excerpt": "Interview-Ready Answer: By resetting its consumer group offset for target partitions to an earlier offset or timestamp using seek() or offset-reset tools. Deep Dive: Beca...",
    "url": "topics/kafka/chapter-12.html#qa-33",
    "keywords": "Interview-Ready Answer: By resetting its consumer group offset for target partitions to an earlier offset or timestamp using seek() or offset-reset tools. Deep Dive: Because Kafka retains log segments on disk independently of reads, a consumer can rewind to yesterday's timestamp (looked up via .timeindex files) and re-"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q34. How do you prevent duplicate processing in Kafka consumers? Advanced",
    "excerpt": "Interview-Ready Answer: Combine at-least-once Kafka delivery with idempotent consumer logic backed by a unique constraint or deduplication store. Deep Dive: Even with ide...",
    "url": "topics/kafka/chapter-12.html#qa-34",
    "keywords": "Interview-Ready Answer: Combine at-least-once Kafka delivery with idempotent consumer logic backed by a unique constraint or deduplication store. Deep Dive: Even with idempotent producers, consumer crashes between DB commit and offset commit cause redelivery. Assign every event a deterministic event_id (or business key"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q35. How do you achieve end-to-end Exactly-Once Processing (and where does it stop)? Advanced",
    "excerpt": "Interview-Ready Answer: Inside Kafka-to-Kafka pipelines, use Idempotent + Transactional Producers with read_committed consumers; across external systems, use At-Least-Onc...",
    "url": "topics/kafka/chapter-12.html#qa-35",
    "keywords": "Interview-Ready Answer: Inside Kafka-to-Kafka pipelines, use Idempotent + Transactional Producers with read_committed consumers; across external systems, use At-Least-Once + Idempotent Consumers + Transactional Outbox. Deep Dive: Kafka's EOS transactions atomically commit output records and input offsets via the Transa"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q36. How would you scale a Kafka architecture to handle millions of events per second? Advanced",
    "excerpt": "Interview-Ready Answer: Scale horizontally across partitions and brokers, maximize batching/compression, keep consumer processing non-blocking, and isolate hot keys. Deep...",
    "url": "topics/kafka/chapter-12.html#qa-36",
    "keywords": "Interview-Ready Answer: Scale horizontally across partitions and brokers, maximize batching/compression, keep consumer processing non-blocking, and isolate hot keys. Deep Dive: 1) Size partitions >= target_throughput / single_partition_limit across many brokers. 2) Tune producer batch.size (64–128KB), linger.ms (10–20m"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q37. How would you diagnose and fix a hot partition in production? Advanced",
    "excerpt": "Interview-Ready Answer: Identify via skewed per-partition byte-in/lag metrics; fix by salting the partition key, using finer-grained keys, or isolating whale tenants. Dee...",
    "url": "topics/kafka/chapter-12.html#qa-37",
    "keywords": "Interview-Ready Answer: Identify via skewed per-partition byte-in/lag metrics; fix by salting the partition key, using finer-grained keys, or isolating whale tenants. Deep Dive: When one key (like a mega-merchant) dominates traffic, one partition's leader broker and single assigned consumer saturate. Add a bounded salt"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q38. How do you avoid database and Kafka dual-write inconsistency? Advanced",
    "excerpt": "Interview-Ready Answer: Use the Transactional Outbox Pattern paired with Change Data Capture (CDC) like Debezium—never dual-write to DB and Kafka in application code. Dee...",
    "url": "topics/kafka/chapter-12.html#qa-38",
    "keywords": "Interview-Ready Answer: Use the Transactional Outbox Pattern paired with Change Data Capture (CDC) like Debezium—never dual-write to DB and Kafka in application code. Deep Dive: Writing to Postgres and Kafka separately cannot be made atomic without slow 2PC. Instead, insert the domain row and an outbox row inside the s"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q39. Design a high-reliability Payment Event Pipeline using Kafka. Advanced",
    "excerpt": "Interview-Ready Answer: Use Outbox + CDC on the write side, RF=3 / min.insync.replicas=2 / acks=all, idempotent consumers with Ledger ACID constraints, external API Idemp...",
    "url": "topics/kafka/chapter-12.html#qa-39",
    "keywords": "Interview-Ready Answer: Use Outbox + CDC on the write side, RF=3 / min.insync.replicas=2 / acks=all, idempotent consumers with Ledger ACID constraints, external API Idempotency-Keys, and strict DLQ alerting. Deep Dive: Key by payment_id or account_id for ordered ledger updates. Use Schema Registry (Full compatibility) "
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q40. How do you handle massive consumer lag during an incident or replay? Advanced",
    "excerpt": "Interview-Ready Answer: Scale consumers up to partition count, switch single-row DB writes to batch upserts, shed non-critical work, or spin up an isolated replay consume...",
    "url": "topics/kafka/chapter-12.html#qa-40",
    "keywords": "Interview-Ready Answer: Scale consumers up to partition count, switch single-row DB writes to batch upserts, shed non-critical work, or spin up an isolated replay consumer group. Deep Dive: First check if lag is from one hot partition or all partitions, and verify downstream DB locks/timeouts. Tune max.poll.records and"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q41. What happens if a producer times out AFTER the broker already committed the message? Advanced",
    "excerpt": "Interview-Ready Answer: Without idempotence, retrying creates a duplicate; with enable.idempotence=true, the broker recognizes the (PID, Partition, Seq) and ACKs without ...",
    "url": "topics/kafka/chapter-12.html#qa-41",
    "keywords": "Interview-Ready Answer: Without idempotence, retrying creates a duplicate; with enable.idempotence=true, the broker recognizes the (PID, Partition, Seq) and ACKs without writing a duplicate. Deep Dive: Because of network ambiguity, the producer cannot tell a dropped request from a dropped ACK. The broker tracks the las"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q42. What are the core architectural limitations of Apache Kafka? Advanced",
    "excerpt": "Interview-Ready Answer: No global topic-wide ordering, partition count ceiling per cluster/rebalance overhead, poor fit for large payloads (>1MB), no ad-hoc filtering/pri...",
    "url": "topics/kafka/chapter-12.html#qa-42",
    "keywords": "Interview-Ready Answer: No global topic-wide ordering, partition count ceiling per cluster/rebalance overhead, poor fit for large payloads (>1MB), no ad-hoc filtering/priority queues, and consumer concurrency capped at partition count. Deep Dive: Kafka also lacks per-message selective acknowledgement (you commit offset"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q43. Explain the Retry Ordering Dilemma and how senior engineers resolve it. Advanced",
    "excerpt": "Interview-Ready Answer: Blocking retries preserve strict key order but stall the whole partition; non-blocking retry topics preserve throughput but break ordering for the...",
    "url": "topics/kafka/chapter-12.html#qa-43",
    "keywords": "Interview-Ready Answer: Blocking retries preserve strict key order but stall the whole partition; non-blocking retry topics preserve throughput but break ordering for the retried key. Deep Dive: If strict key order is non-negotiable (e.g., bank account state transitions), either pause the specific key in a small per-ke"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q44. How do Kafka Transactions prevent 'zombie' producers during split-brain? Advanced",
    "excerpt": "Interview-Ready Answer: Via transactional.id registration and monotonic Producer Epoch bumping (zombie fencing) at the Transaction Coordinator. Deep Dive: If Producer A f...",
    "url": "topics/kafka/chapter-12.html#qa-44",
    "keywords": "Interview-Ready Answer: Via transactional.id registration and monotonic Producer Epoch bumping (zombie fencing) at the Transaction Coordinator. Deep Dive: If Producer A freezes in a 40s GC pause and Kubernetes launches replacement Producer B with the same transactional.id, Producer B contacts the Transaction Coordinato"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q45. How do you handle payloads larger than Kafka's default 1 MB limit? Advanced",
    "excerpt": "Interview-Ready Answer: Use the Claim-Check Pattern: write large payloads to S3/GCS and publish a small metadata + URI pointer event in Kafka. Deep Dive: Raising broker m...",
    "url": "topics/kafka/chapter-12.html#qa-45",
    "keywords": "Interview-Ready Answer: Use the Claim-Check Pattern: write large payloads to S3/GCS and publish a small metadata + URI pointer event in Kafka. Deep Dive: Raising broker message.max.bytes to 20–50 MB causes massive JVM buffer allocations, replication stalls, and consumer OOMs. With Claim-Check, Kafka stays fast and lean"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q46. How does Multi-Region Kafka disaster recovery / replication work? Advanced",
    "excerpt": "Interview-Ready Answer: Using asynchronous cross-region replication like MirrorMaker 2 (Kafka Connect-based), rather than stretching one synchronous Raft/ISR cluster acro...",
    "url": "topics/kafka/chapter-12.html#qa-46",
    "keywords": "Interview-Ready Answer: Using asynchronous cross-region replication like MirrorMaker 2 (Kafka Connect-based), rather than stretching one synchronous Raft/ISR cluster across WANs. Deep Dive: Stretching a single Kafka cluster across continents destroys acks=all latency and risks split-brain over WAN links. MirrorMaker 2 "
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q47. Why do Kubernetes rolling deployments trigger Kafka rebalance storms, and how do you stop them? Advanced",
    "excerpt": "Interview-Ready Answer: Rolling 20 pods one-by-one triggers 20 consecutive rebalances; stop them with Cooperative Sticky / KIP-848 rebalancing plus Static Group Membershi...",
    "url": "topics/kafka/chapter-12.html#qa-47",
    "keywords": "Interview-Ready Answer: Rolling 20 pods one-by-one triggers 20 consecutive rebalances; stop them with Cooperative Sticky / KIP-848 rebalancing plus Static Group Membership (group.instance.id). Deep Dive: With static membership and a tuned session.timeout.ms (e.g., 45s), a pod restarting quickly rejoins with the exact s"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q48. Explain the 'Last Stable Offset' (LSO) in transactional Kafka consumers. Advanced",
    "excerpt": "Interview-Ready Answer: LSO is the lowest offset of any currently open (uncommitted/unaborted) transaction in a partition; read_committed consumers cannot read past LSO. ...",
    "url": "topics/kafka/chapter-12.html#qa-48",
    "keywords": "Interview-Ready Answer: LSO is the lowest offset of any currently open (uncommitted/unaborted) transaction in a partition; read_committed consumers cannot read past LSO. Deep Dive: Even if newer non-transactional messages arrive after an open transaction, a read_committed consumer pauses at LSO to preserve partition or"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q49. How do you size partitions for a brand-new mission-critical topic? Advanced",
    "excerpt": "Interview-Ready Answer: Compute max(Target_Throughput / Single_Partition_Write, Target_Throughput / Single_Consumer_Throughput), add 2–3x growth headroom, and pick a high...",
    "url": "topics/kafka/chapter-12.html#qa-49",
    "keywords": "Interview-Ready Answer: Compute max(Target_Throughput / Single_Partition_Write, Target_Throughput / Single_Consumer_Throughput), add 2–3x growth headroom, and pick a highly divisible number. Deep Dive: Consumer processing speed (DB/API I/O) is almost always lower than broker write speed, so consumer parallelism usually"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q50. What is Tiered Storage (KIP-405) and what trade-off does it introduce? Advanced",
    "excerpt": "Interview-Ready Answer: Offloading closed historical log segments to cheap object storage (S3/GCS) while keeping recent hot segments on local broker NVMe disks. Deep Dive...",
    "url": "topics/kafka/chapter-12.html#qa-50",
    "keywords": "Interview-Ready Answer: Offloading closed historical log segments to cheap object storage (S3/GCS) while keeping recent hot segments on local broker NVMe disks. Deep Dive: Traditionally, keeping 90 days of retention forced scaling expensive broker EBS/NVMe disks even when traffic was idle. Tiered storage decouples comp"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q51. How do you choose between Choreography and Orchestration for a Kafka Saga? Advanced",
    "excerpt": "Interview-Ready Answer: Use Choreography for simple 2–3 step decoupled flows; use Orchestration when workflows have 4+ steps, complex branching, or strict rollback visibi...",
    "url": "topics/kafka/chapter-12.html#qa-51",
    "keywords": "Interview-Ready Answer: Use Choreography for simple 2–3 step decoupled flows; use Orchestration when workflows have 4+ steps, complex branching, or strict rollback visibility. Deep Dive: In choreography, Order, Inventory, and Payment react to events organically—zero central bottleneck, but debugging a stuck order requi"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q52. You get paged at 3 AM for UnderReplicatedPartitions > 0. Walk through your debugging steps. Advanced",
    "excerpt": "Interview-Ready Answer: Check which broker(s) own the lagging followers, distinguish a dead broker from a slow/saturated one, and inspect disk, NIC, GC, and ISR churn. De...",
    "url": "topics/kafka/chapter-12.html#qa-52",
    "keywords": "Interview-Ready Answer: Check which broker(s) own the lagging followers, distinguish a dead broker from a slow/saturated one, and inspect disk, NIC, GC, and ISR churn. Deep Dive: 1) Check OfflinePartitionsCount and ActiveControllerCount first to assess availability risk. 2) Identify the broker hosting out-of-sync follo"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q53. Event Notification vs. Event-Carried State Transfer (ECST): how do you decide? Advanced",
    "excerpt": "Interview-Ready Answer: Use Event Notification for tiny signals where source-of-truth freshness is critical; use ECST when downstream services need autonomous resilience ...",
    "url": "topics/kafka/chapter-12.html#qa-53",
    "keywords": "Interview-Ready Answer: Use Event Notification for tiny signals where source-of-truth freshness is critical; use ECST when downstream services need autonomous resilience and zero callback load. Deep Dive: If 10 consumers get a thin OrderCreated event and all immediately call GET /orders/{id}, a 1M-event replay DDoSes t"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q54. Why does Kafka guarantee single-partition ordering ONLY with idempotent/capped in-flight requests? Advanced",
    "excerpt": "Interview-Ready Answer: Because pipelining multiple unacknowledged requests over TCP can allow Batch 2 to succeed after Batch 1 fails and gets retried—reordering them on ...",
    "url": "topics/kafka/chapter-12.html#qa-54",
    "keywords": "Interview-Ready Answer: Because pipelining multiple unacknowledged requests over TCP can allow Batch 2 to succeed after Batch 1 fails and gets retried—reordering them on the broker. Deep Dive: Before idempotence, the only fix was max.in.flight.requests.per.connection=1, which crushed throughput. With enable.idempotence"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q55. How does Log Compaction work internally, and why do live consumers still see duplicate keys? Advanced",
    "excerpt": "Interview-Ready Answer: Background Log Cleaner threads compact only closed, immutable segments by keeping the latest offset per key—the active segment is never compacted....",
    "url": "topics/kafka/chapter-12.html#qa-55",
    "keywords": "Interview-Ready Answer: Background Log Cleaner threads compact only closed, immutable segments by keeping the latest offset per key—the active segment is never compacted. Deep Dive: Compaction is an asynchronous background space-reclamation mechanism, not an ingestion-time deduplicator. While a key is updated 10 times "
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q56. What are Eligible Leader Replicas (KIP-966) and Share Groups (KIP-932) in Kafka 4.x? Advanced",
    "excerpt": "Interview-Ready Answer: KIP-966 (ELR, preview in 4.0) prevents \"Last Replica Standing\" data loss during clean elections, while KIP-932 (Share Groups, Early Access in 4.0,...",
    "url": "topics/kafka/chapter-12.html#qa-56",
    "keywords": "Interview-Ready Answer: KIP-966 (ELR, preview in 4.0) prevents \"Last Replica Standing\" data loss during clean elections, while KIP-932 (Share Groups, Early Access in 4.0, Production-Ready in Kafka 4.2) adds queue-style per-record ACKs across multiple consumers per partition. Deep Dive: ELR extends KRaft leader metadata"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q57. What happens when you increase partition count on an existing topic? Advanced",
    "excerpt": "Interview-Ready Answer: New writes immediately distribute across all N+K partitions, changing murmur2(key) % N routing, while historical records remain untouched in the o...",
    "url": "topics/kafka/chapter-12.html#qa-57",
    "keywords": "Interview-Ready Answer: New writes immediately distribute across all N+K partitions, changing murmur2(key) % N routing, while historical records remain untouched in the original N partitions—temporarily breaking per-key ordering. Deep Dive: Kafka does not re-shuffle existing log segments when partitions are added. Duri"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q58. How would you redistribute partitions after adding new brokers to a cluster? Advanced",
    "excerpt": "Interview-Ready Answer: Adding brokers does not auto-migrate existing partitions; you run throttled partition reassignment (via kafka-reassign-partitions.sh or Cruise Con...",
    "url": "topics/kafka/chapter-12.html#qa-58",
    "keywords": "Interview-Ready Answer: Adding brokers does not auto-migrate existing partitions; you run throttled partition reassignment (via kafka-reassign-partitions.sh or Cruise Control) to move replicas and balance leaders. Deep Dive: Reassignment generates a new replica placement plan across racks/AZs, copies segments onto the "
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q59. Can two consumers process records from the same partition concurrently? Advanced",
    "excerpt": "Interview-Ready Answer: Not in a standard Kafka Consumer Group (1 partition → at most 1 consumer per group), unless you use Share Groups (KIP-932, GA in Kafka 4.2) or dec...",
    "url": "topics/kafka/chapter-12.html#qa-59",
    "keywords": "Interview-Ready Answer: Not in a standard Kafka Consumer Group (1 partition → at most 1 consumer per group), unless you use Share Groups (KIP-932, GA in Kafka 4.2) or decouple processing inside one consumer via an in-memory worker pool. Deep Dive: Standard consumer groups enforce single-owner partition assignment to pr"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q60. What is the difference between current consumer position and committed offset? Intermediate",
    "excerpt": "Interview-Ready Answer: Current position is the consumer's in-memory next offset to fetch/read, whereas the committed offset is the durable checkpoint persisted in __cons...",
    "url": "topics/kafka/chapter-12.html#qa-60",
    "keywords": "Interview-Ready Answer: Current position is the consumer's in-memory next offset to fetch/read, whereas the committed offset is the durable checkpoint persisted in __consumer_offsets used after crashes or rebalances. Deep Dive: If a consumer fetches and processes offsets 100–120 (advancing its in-memory position to 121"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q61. How would you safely replay events without duplicating business operations? Advanced",
    "excerpt": "Interview-Ready Answer: Stop the target consumer group, reset offsets to the target timestamp/offset, and rely on idempotent consumers (DB unique constraints / deduplicat...",
    "url": "topics/kafka/chapter-12.html#qa-61",
    "keywords": "Interview-Ready Answer: Stop the target consumer group, reset offsets to the target timestamp/offset, and rely on idempotent consumers (DB unique constraints / deduplication tables + version guards) plus isolating side-effecting consumers. Deep Dive: Before running kafka-consumer-groups.sh --reset-offsets --to-datetime"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q62. How would you handle a consumer that is stuck processing one message? Advanced",
    "excerpt": "Interview-Ready Answer: Bounded retries + non-blocking Retry Topic or Dead Letter Queue (DLQ) for poison pills, paired with tight external call timeouts below max.poll.in...",
    "url": "topics/kafka/chapter-12.html#qa-62",
    "keywords": "Interview-Ready Answer: Bounded retries + non-blocking Retry Topic or Dead Letter Queue (DLQ) for poison pills, paired with tight external call timeouts below max.poll.interval.ms so the consumer isn't evicted in an endless rebalance loop. Deep Dive: If one unprocessable message causes an infinite crash/retry loop, the"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q63. How would you design multi-tenant Kafka infrastructure? Advanced",
    "excerpt": "Interview-Ready Answer: Combine TLS encryption, mTLS/SASL authentication, namespace-prefixed ACLs, client byte-rate/CPU quotas, partition governance, and dedicated cluste...",
    "url": "topics/kafka/chapter-12.html#qa-63",
    "keywords": "Interview-Ready Answer: Combine TLS encryption, mTLS/SASL authentication, namespace-prefixed ACLs, client byte-rate/CPU quotas, partition governance, and dedicated clusters or topics for high-risk \"whale\" workloads. Deep Dive: Multi-tenancy fails when one noisy team floods broker NICs, fills disks, or creates thousands"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q64. How do you estimate the disk capacity required for a Kafka cluster? Advanced",
    "excerpt": "Interview-Ready Answer: Multiply compressed daily write volume by retention days and Replication Factor, then add 25–30% headroom for segment indexes, compaction spikes, ...",
    "url": "topics/kafka/chapter-12.html#qa-64",
    "keywords": "Interview-Ready Answer: Multiply compressed daily write volume by retention days and Replication Factor, then add 25–30% headroom for segment indexes, compaction spikes, and filesystem safety. Deep Dive: Formula: Disk = (Msg/sec × Avg Size / Compression Ratio) × 86,400 × Retention Days × RF × 1.3 . Always account for w"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q65. What happens if an open Kafka transaction takes too long? Advanced",
    "excerpt": "Interview-Ready Answer: It stalls all read_committed consumers on affected partitions at the Last Stable Offset (LSO) until it completes or hits transaction.timeout.ms an...",
    "url": "topics/kafka/chapter-12.html#qa-65",
    "keywords": "Interview-Ready Answer: It stalls all read_committed consumers on affected partitions at the Last Stable Offset (LSO) until it completes or hits transaction.timeout.ms and is aborted by the Transaction Coordinator. Deep Dive: Because read_committed consumers preserve offset ordering and cannot skip past an undecided tr"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q66. What is the difference between Classic Consumer Groups and KIP-848? Advanced",
    "excerpt": "Interview-Ready Answer: Classic groups rely on client-side assignment via global JoinGroup / SyncGroup synchronization barriers, whereas KIP-848 moves assignment onto the...",
    "url": "topics/kafka/chapter-12.html#qa-66",
    "keywords": "Interview-Ready Answer: Classic groups rely on client-side assignment via global JoinGroup / SyncGroup synchronization barriers, whereas KIP-848 moves assignment onto the Group Coordinator broker using asynchronous heartbeat reconciliation. Deep Dive: Under the classic protocol (including Cooperative Sticky), one elect"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q67. When would you use Share Groups instead of regular Consumer Groups? Advanced",
    "excerpt": "Interview-Ready Answer: Use Share Groups (KIP-932, GA in Kafka 4.2) for unordered work-queue jobs where slow per-item processing requires scaling workers beyond partition...",
    "url": "topics/kafka/chapter-12.html#qa-67",
    "keywords": "Interview-Ready Answer: Use Share Groups (KIP-932, GA in Kafka 4.2) for unordered work-queue jobs where slow per-item processing requires scaling workers beyond partition count and per-record ACKs; use regular Consumer Groups whenever ordering or offset replay is needed. Deep Dive: Regular consumer groups tie concurren"
  },
  {
    "type": "qa",
    "topic": "Kafka",
    "chapter": "Ch 12",
    "title": "Q68. How would you migrate a production system from RabbitMQ to Kafka? Advanced",
    "excerpt": "Interview-Ready Answer: Never treat Kafka as a drop-in broker swap—redesign push routing and per-message ACKs into key-partitioned topics + DLQs, then run a phased dual-p...",
    "url": "topics/kafka/chapter-12.html#qa-68",
    "keywords": "Interview-Ready Answer: Never treat Kafka as a drop-in broker swap—redesign push routing and per-message ACKs into key-partitioned topics + DLQs, then run a phased dual-publish / shadow-consumer migration with parity checks before cutting over. Deep Dive: Step 1: Map RabbitMQ exchanges/routing keys to Kafka topics and "
  },
  {
    "type": "chapter",
    "topic": "Kafka",
    "chapter": "Ch 13",
    "title": "System Design Interview Scenarios",
    "excerpt": "5 full whiteboard scenarios: E-commerce Orders, Notifications, Payments, Activity Tracking, Inventory.",
    "url": "topics/kafka/chapter-13.html",
    "keywords": "Walk through each scenario as you would on a 45-minute system design whiteboard. Expand any scenario to inspect all 11 architectural dimensions. (Note: Throughput, latency, and partition figures below are hypothetical design assumptions used to demonstrate capacity sizing—always derive them from workload math in your interview.) Scenario 1: Design an Order-Processing System Using Kafka E-Commerce Functional & Non-Functional Requirements (Hypothet"
  },
  {
    "type": "scenario",
    "topic": "Kafka",
    "chapter": "Ch 13",
    "title": "Scenario 1: Design an Order-Processing System Using Kafka E-Commerce",
    "excerpt": "Functional & Non-Functional Requirements (Hypothetical Sizing Assumptions): Place orders, reserve inventory, charge payment, notify customer, update order history. Target...",
    "url": "topics/kafka/chapter-13.html#sc-1",
    "keywords": "Functional & Non-Functional Requirements (Hypothetical Sizing Assumptions): Place orders, reserve inventory, charge payment, notify customer, update order history. Target 10k orders/sec peak (flash sales), <200 ms checkout API p99, zero lost orders, eventual consistency (<2s) across downstream steps. High-Level Archite"
  },
  {
    "type": "scenario",
    "topic": "Kafka",
    "chapter": "Ch 13",
    "title": "Scenario 2: Design a Highly Scalable Notification System Messaging",
    "excerpt": "Functional & Non-Functional Requirements: Send Email, SMS, and Push notifications triggered by domain events or API requests. Must handle 100k+ msgs/sec during marketing ...",
    "url": "topics/kafka/chapter-13.html#sc-2",
    "keywords": "Functional & Non-Functional Requirements: Send Email, SMS, and Push notifications triggered by domain events or API requests. Must handle 100k+ msgs/sec during marketing blasts while guaranteeing <3s delivery for critical OTP/2FA codes , respecting user preferences and provider rate limits. High-Level Architecture: Ups"
  },
  {
    "type": "scenario",
    "topic": "Kafka",
    "chapter": "Ch 13",
    "title": "Scenario 3: Design a Payment Event Processing Pipeline FinTech",
    "excerpt": "Functional & Non-Functional Requirements: Process card charges, payouts, refunds, and double-entry ledger postings. Zero data loss, zero double charges, strict audit trai...",
    "url": "topics/kafka/chapter-13.html#sc-3",
    "keywords": "Functional & Non-Functional Requirements: Process card charges, payouts, refunds, and double-entry ledger postings. Zero data loss, zero double charges, strict audit trail, 5,000 TPS sustained, p99 end-to-end <500 ms. High-Level Architecture: Payment API → Postgres (Payment Intent + Outbox) → Debezium CDC → Kafka ( RF="
  },
  {
    "type": "scenario",
    "topic": "Kafka",
    "chapter": "Ch 13",
    "title": "Scenario 4: Design a Real-Time User Activity Tracking System Big Data / Streaming",
    "excerpt": "Functional & Non-Functional Requirements: Capture page views, clicks, scroll depth, and impressions from mobile/web clients. 1M+ events/sec, minimal battery/client overhe...",
    "url": "topics/kafka/chapter-13.html#sc-4",
    "keywords": "Functional & Non-Functional Requirements: Capture page views, clicks, scroll depth, and impressions from mobile/web clients. 1M+ events/sec, minimal battery/client overhead, real-time dashboards (<5s freshness) + long-term S3 data lake for ML. High-Level Architecture: Mobile/Web SDK (client-side batching) → Edge Ingest"
  },
  {
    "type": "scenario",
    "topic": "Kafka",
    "chapter": "Ch 13",
    "title": "Scenario 5: Design an Inventory Synchronization System Distributed State",
    "excerpt": "Functional & Non-Functional Requirements: Synchronize stock counts across physical warehouses (ERP), online storefront cache, search index, and checkout reservation servi...",
    "url": "topics/kafka/chapter-13.html#sc-5",
    "keywords": "Functional & Non-Functional Requirements: Synchronize stock counts across physical warehouses (ERP), online storefront cache, search index, and checkout reservation service. Prevent overselling while keeping product search pages accurate within 1–2 seconds across 10M+ SKUs. High-Level Architecture: Warehouse ERP / Orde"
  },
  {
    "type": "chapter",
    "topic": "Kafka",
    "chapter": "Ch 14",
    "title": "Quick Revision and Interview Cheat Sheet",
    "excerpt": "One-page architecture summary, trade-off matrix, and 25 must-remember interview points.",
    "url": "topics/kafka/chapter-14.html",
    "keywords": "Kafka Architecture in One Page Mental Model Summary Producers serialize, hash keys (or sticky-partition), batch, compress, and send records directly to each partition's Leader Broker . Brokers append batches sequentially to OS Page Cache / disk segments and replicate to Followers ; the KRaft Controller Quorum manages cluster metadata and leader elections natively without ZooKeeper. Once all ISR members copy an offset, the High Watermark advances."
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 14",
    "title": "Kafka Architecture in One Page",
    "excerpt": "Mental Model Summary Producers serialize, hash keys (or sticky-partition), batch, compress, and send records directly to each partition's Leader Broker . Brokers append b...",
    "url": "topics/kafka/chapter-14.html#ch14-onepage",
    "keywords": "Mental Model Summary Producers serialize, hash keys (or sticky-partition), batch, compress, and send records directly to each partition's Leader Broker . Brokers append batches sequentially to OS Page Cache / disk segments and replicate to Followers ; the KRaft Controller Quorum manages cluster metadata and leader elections natively without ZooKeep"
  },
  {
    "type": "section",
    "topic": "Kafka",
    "chapter": "Ch 14",
    "title": "25 Must-Remember Senior Interview Points",
    "excerpt": "Kafka is a commit log, not a destructive queue: Reads do not delete data; retention is time/size/compaction driven. KRaft is standard: ZooKeeper is deprecated in 3.5+ and...",
    "url": "topics/kafka/chapter-14.html#ch14-25points",
    "keywords": "Kafka is a commit log, not a destructive queue: Reads do not delete data; retention is time/size/compaction driven. KRaft is standard: ZooKeeper is deprecated in 3.5+ and completely removed in Kafka 4.0. acks=all alone isn't enough: Without min.insync.replicas ≥ 2 , an ISR of size 1 silently degrades acks=all to acks=1 . Modern defaults (3.0+): ena"
  },
  {
    "type": "chapter",
    "topic": "Kafka",
    "chapter": "GL",
    "title": "Glossary of Important Kafka Terminology",
    "excerpt": "Concise definitions of core Kafka, KRaft, replication, and Kafka 4.0 terms.",
    "url": "topics/kafka/glossary.html",
    "keywords": "Term Concise Definition Broker A single Kafka server node storing partitions and serving client produce/fetch requests. Cluster A coordinated group of brokers and controllers acting as one distributed streaming system. KRaft Kafka Raft Metadata Mode—native Raft consensus quorum replacing ZooKeeper (mandatory in Kafka 4.0). Topic Logical stream/category name to which producers write and consumers subscribe. Partition Physical, ordered, immutable a"
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "Broker",
    "excerpt": "A single Kafka server node storing partitions and serving client produce/fetch requests.",
    "url": "topics/kafka/glossary.html",
    "keywords": "A single Kafka server node storing partitions and serving client produce/fetch requests."
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "Cluster",
    "excerpt": "A coordinated group of brokers and controllers acting as one distributed streaming system.",
    "url": "topics/kafka/glossary.html",
    "keywords": "A coordinated group of brokers and controllers acting as one distributed streaming system."
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "KRaft",
    "excerpt": "Kafka Raft Metadata Mode—native Raft consensus quorum replacing ZooKeeper (mandatory in Kafka 4.0).",
    "url": "topics/kafka/glossary.html",
    "keywords": "Kafka Raft Metadata Mode—native Raft consensus quorum replacing ZooKeeper (mandatory in Kafka 4.0)."
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "Topic",
    "excerpt": "Logical stream/category name to which producers write and consumers subscribe.",
    "url": "topics/kafka/glossary.html",
    "keywords": "Logical stream/category name to which producers write and consumers subscribe."
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "Partition",
    "excerpt": "Physical, ordered, immutable append-only log shard of a topic; unit of parallelism and replication.",
    "url": "topics/kafka/glossary.html",
    "keywords": "Physical, ordered, immutable append-only log shard of a topic; unit of parallelism and replication."
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "Offset",
    "excerpt": "Monotonic 64-bit sequence ID assigned to each record inside a partition.",
    "url": "topics/kafka/glossary.html",
    "keywords": "Monotonic 64-bit sequence ID assigned to each record inside a partition."
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "Consumer Group",
    "excerpt": "Named group of consumers sharing topic partitions (1 partition → at most 1 consumer in the group).",
    "url": "topics/kafka/glossary.html",
    "keywords": "Named group of consumers sharing topic partitions (1 partition → at most 1 consumer in the group)."
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "Group Coordinator",
    "excerpt": "Broker managing consumer group heartbeats, membership, rebalances, and offset commits.",
    "url": "topics/kafka/glossary.html",
    "keywords": "Broker managing consumer group heartbeats, membership, rebalances, and offset commits."
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "ISR (In-Sync Replicas)",
    "excerpt": "Leader plus followers currently caught up within replica.lag.time.max.ms .",
    "url": "topics/kafka/glossary.html",
    "keywords": "Leader plus followers currently caught up within replica.lag.time.max.ms ."
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "High Watermark (HW)",
    "excerpt": "Replication visibility boundary advanced by the leader based on ISR replication progress; standard ( read_uncommitted ) consumers cannot read beyond HW.",
    "url": "topics/kafka/glossary.html",
    "keywords": "Replication visibility boundary advanced by the leader based on ISR replication progress; standard ( read_uncommitted ) consumers cannot read beyond HW."
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "LEO (Log End Offset)",
    "excerpt": "The offset of the next record to be appended on a replica.",
    "url": "topics/kafka/glossary.html",
    "keywords": "The offset of the next record to be appended on a replica."
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "LSO (Last Stable Offset)",
    "excerpt": "Lowest offset of any open transaction; caps reads for read_committed consumers.",
    "url": "topics/kafka/glossary.html",
    "keywords": "Lowest offset of any open transaction; caps reads for read_committed consumers."
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "PID & Epoch",
    "excerpt": "Producer ID and monotonic epoch used for idempotent deduplication and transactional zombie fencing.",
    "url": "topics/kafka/glossary.html",
    "keywords": "Producer ID and monotonic epoch used for idempotent deduplication and transactional zombie fencing."
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "Log Compaction",
    "excerpt": "Retention mode keeping at least the latest record per unique key indefinitely.",
    "url": "topics/kafka/glossary.html",
    "keywords": "Retention mode keeping at least the latest record per unique key indefinitely."
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "Tombstone",
    "excerpt": "Record with a non-null key and null value instructing log compaction to delete that key.",
    "url": "topics/kafka/glossary.html",
    "keywords": "Record with a non-null key and null value instructing log compaction to delete that key."
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "DLQ (Dead Letter Queue)",
    "excerpt": "Fallback topic isolating unprocessable/poison-pill records for inspection and replay.",
    "url": "topics/kafka/glossary.html",
    "keywords": "Fallback topic isolating unprocessable/poison-pill records for inspection and replay."
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "Transactional Outbox",
    "excerpt": "Pattern storing domain changes and outgoing events in one local ACID DB transaction before CDC relays them to Kafka.",
    "url": "topics/kafka/glossary.html",
    "keywords": "Pattern storing domain changes and outgoing events in one local ACID DB transaction before CDC relays them to Kafka."
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "Claim-Check Pattern",
    "excerpt": "Storing large (>1 MB) payloads in S3/GCS and publishing only a URI pointer event in Kafka.",
    "url": "topics/kafka/glossary.html",
    "keywords": "Storing large (>1 MB) payloads in S3/GCS and publishing only a URI pointer event in Kafka."
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "KIP-848",
    "excerpt": "Next-generation broker-driven incremental consumer rebalance protocol (GA in Kafka 4.0; enabled via group.protocol=consumer while classic remains default in 4.x clients).",
    "url": "topics/kafka/glossary.html",
    "keywords": "Next-generation broker-driven incremental consumer rebalance protocol (GA in Kafka 4.0; enabled via group.protocol=consumer while classic remains default in 4.x clients)."
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "ELR (KIP-966)",
    "excerpt": "Eligible Leader Replicas (preview in Kafka 4.0)—tracks non-ISR replicas guaranteed to hold committed data up to the frozen High Watermark.",
    "url": "topics/kafka/glossary.html",
    "keywords": "Eligible Leader Replicas (preview in Kafka 4.0)—tracks non-ISR replicas guaranteed to hold committed data up to the frozen High Watermark."
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "Share Groups (KIP-932)",
    "excerpt": "Queue-style consumer model (Early Access in 4.0, Production-Ready in Kafka 4.2) using KafkaShareConsumer to allow multiple consumers per partition with per-record ACKs ( ACCEPT / RELEASE / REJECT / RENEW ).",
    "url": "topics/kafka/glossary.html",
    "keywords": "Queue-style consumer model (Early Access in 4.0, Production-Ready in Kafka 4.2) using KafkaShareConsumer to allow multiple consumers per partition with per-record ACKs ( ACCEPT / RELEASE / REJECT / RENEW )."
  },
  {
    "type": "glossary",
    "topic": "Kafka",
    "chapter": "Glossary",
    "title": "Zero-Copy ( sendfile )",
    "excerpt": "OS kernel optimization transferring bytes directly from OS Page Cache to NIC socket buffer without user-space copies.",
    "url": "topics/kafka/glossary.html",
    "keywords": "OS kernel optimization transferring bytes directly from OS Page Cache to NIC socket buffer without user-space copies."
  },
  {
    "type": "chapter",
    "topic": "Kafka",
    "chapter": "CK",
    "title": "Self-Assessment Readiness Checklist",
    "excerpt": "Interactive 12-point whiteboard readiness tracker persisted in your browser.",
    "url": "topics/kafka/self-assessment.html",
    "keywords": "Check off each capability only when you can explain it on a whiteboard in 2 minutes without notes. Progress saves automatically in your browser. Explain why Kafka uses an append-only log & how it differs from RabbitMQ/Redis Pub/Sub. Draw a KRaft Kafka cluster showing brokers, leaders/followers, producers, and 2 consumer groups. Explain key routing, sticky partitioning, and why increasing partitions breaks key ordering. Compare acks=0/1/all and ex"
  }
];
