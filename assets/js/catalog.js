/* Engineering Interview Academy — Topics & Chapter Catalog */
(function (global) {
  const TOPICS = [
    {
      id: 'kafka',
      title: 'Apache Kafka',
      shortTitle: 'Kafka',
      kicker: 'Apache Kafka 3.x / 4.x • KRaft',
      status: 'available',
      url: 'topics/kafka/index.html',
      description: 'Trade-off-driven deep dive into distributed commit logs, KRaft, replication, EOS transactions, storage internals, and 68 senior interview Q&As.',
      chapterCount: 14,
      totalMinutes: 142,
      modules: [
        {
          id: 'foundations',
          title: 'A. Foundations',
          chapters: [
            {
              id: 'ch1', num: '01', title: 'Understanding Kafka',
              desc: 'Distributed commit log model, event streaming vs queues, and Kafka vs RabbitMQ/Redis/RPC.',
              url: 'topics/kafka/chapter-01.html', minutes: 6, timeLabel: '6 min read'
            },
            {
              id: 'ch2', num: '02', title: 'Kafka Architecture and Core Components',
              desc: 'Brokers, topics, partitions, producers, consumers, end-to-end flow, and ZooKeeper vs KRaft.',
              url: 'topics/kafka/chapter-02.html', minutes: 6, timeLabel: '6 min read'
            },
            {
              id: 'ch3', num: '03', title: 'Topics, Partitions and Ordering',
              desc: 'Partition scaling, key hashing, sticky partitioning, hot partitions, reassignment, and sizing math.',
              url: 'topics/kafka/chapter-03.html', minutes: 8, timeLabel: '8 min read'
            }
          ]
        },
        {
          id: 'clients',
          title: 'B. Producers, Consumers and Reliability',
          chapters: [
            {
              id: 'ch4', num: '04', title: 'Producers and Message Publishing',
              desc: 'Batching, compression, acks=0/1/all, idempotent producers, PID expiry, and failure handling.',
              url: 'topics/kafka/chapter-04.html', minutes: 7, timeLabel: '7 min read'
            },
            {
              id: 'ch5', num: '05', title: 'Consumers and Consumer Groups',
              desc: 'Pull model, offset management & replay, Cooperative Sticky vs KIP-848, Share Groups (4.2+), and lag.',
              url: 'topics/kafka/chapter-05.html', minutes: 9, timeLabel: '9 min read'
            },
            {
              id: 'ch6', num: '06', title: 'Replication and Fault Tolerance',
              desc: 'Leader/follower replication, ISR, LEO/HW/LSO, min.insync.replicas, KIP-966 ELR, and failover.',
              url: 'topics/kafka/chapter-06.html', minutes: 8, timeLabel: '8 min read'
            },
            {
              id: 'ch7', num: '07', title: 'Message Delivery Semantics',
              desc: 'At-most-once, at-least-once, Kafka Transactions (EOS), LSO, and external DB idempotency.',
              url: 'topics/kafka/chapter-07.html', minutes: 7, timeLabel: '7 min read'
            },
            {
              id: 'ch8', num: '08', title: 'Retries and Dead Letter Queues',
              desc: 'Transient vs poison-pill errors, non-blocking retry topics, DLQs, and ordering trade-offs.',
              url: 'topics/kafka/chapter-08.html', minutes: 5, timeLabel: '5 min read'
            }
          ]
        },
        {
          id: 'internals',
          title: 'C. Internals and Production',
          chapters: [
            {
              id: 'ch9', num: '09', title: 'Kafka Storage Internals',
              desc: 'Log segments, sparse indexes, retention & disk sizing math, compaction, tombstones, and sendfile().',
              url: 'topics/kafka/chapter-09.html', minutes: 8, timeLabel: '8 min read'
            },
            {
              id: 'ch10', num: '10', title: 'Performance, Scalability and Production Challenges',
              desc: 'Capacity planning, security & ACLs, consumer lag, hot keys, Tiered Storage (KIP-405), and metrics.',
              url: 'topics/kafka/chapter-10.html', minutes: 10, timeLabel: '10 min read'
            }
          ]
        },
        {
          id: 'design',
          title: 'D. System Design and Interviews',
          chapters: [
            {
              id: 'ch11', num: '11', title: 'Event-Driven Architecture and System Design',
              desc: 'Pub/sub vs ECST, Transactional Outbox + CDC, Schema Registry, and 5 real-world blueprints.',
              url: 'topics/kafka/chapter-11.html', minutes: 15, timeLabel: '15 min read'
            },
            {
              id: 'ch12', num: '12', title: 'Kafka Interview Questions and Answers',
              desc: '68 curated Fundamental, Intermediate, and Advanced interview Q&As with concise senior answers.',
              url: 'topics/kafka/chapter-12.html', minutes: 35, timeLabel: '35 min Q&A'
            },
            {
              id: 'ch13', num: '13', title: 'System Design Interview Scenarios',
              desc: '5 full whiteboard scenarios: E-commerce Orders, Notifications, Payments, Activity Tracking, Inventory.',
              url: 'topics/kafka/chapter-13.html', minutes: 30, timeLabel: '30 min practice'
            },
            {
              id: 'ch14', num: '14', title: 'Quick Revision and Interview Cheat Sheet',
              desc: 'One-page architecture summary, trade-off matrix, and 25 must-remember interview points.',
              url: 'topics/kafka/chapter-14.html', minutes: 8, timeLabel: '8 min revision'
            }
          ]
        }
      ],
      extras: [
        {
          id: 'glossary', num: 'GL', title: 'Glossary of Kafka Terminology',
          desc: 'Concise definitions of core Kafka, KRaft, replication, and Kafka 4.0 terms.',
          url: 'topics/kafka/glossary.html', minutes: 2
        },
        {
          id: 'self-assessment', num: 'CK', title: 'Self-Assessment Readiness Checklist',
          desc: 'Interactive 12-point whiteboard readiness tracker persisted in your browser.',
          url: 'topics/kafka/self-assessment.html', minutes: 2
        }
      ]
    },
    {
      id: 'distributed-systems',
      title: 'Distributed Systems',
      status: 'coming-soon',
      description: 'Consensus (Raft, Paxos), vector clocks, distributed locks, CAP/PACELC, and split-brain mitigation.'
    },
    {
      id: 'database-internals',
      title: 'Database Internals',
      status: 'coming-soon',
      description: 'B-Trees vs LSM-Trees, WAL, MVCC, isolation levels, vacuuming, sharding, and query planning.'
    },
    {
      id: 'redis-caching',
      title: 'Redis and Caching',
      status: 'coming-soon',
      description: 'Cache invalidation patterns, thundering herd protection, Redis Cluster, persistence, and rate limiting.'
    },
    {
      id: 'microservices',
      title: 'Microservices Architecture',
      status: 'coming-soon',
      description: 'Service boundaries, Saga orchestration vs choreography, API gateways, and circuit breakers.'
    },
    {
      id: 'system-design',
      title: 'System Design',
      status: 'coming-soon',
      description: 'End-to-end architecture blueprints, back-of-the-envelope capacity math, and trade-off articulation.'
    },
    {
      id: 'scalability-ha',
      title: 'Scalability and High Availability',
      status: 'coming-soon',
      description: 'Load balancing, consistent hashing, multi-region active-active failover, and backpressure.'
    },
    {
      id: 'production-engineering',
      title: 'Production Engineering',
      status: 'coming-soon',
      description: 'SLOs, observability, tail latency debugging, graceful degradation, and incident postmortems.'
    }
  ];

  function getAllChapters(topicId) {
    const topic = TOPICS.find((t) => t.id === topicId);
    if (!topic || !topic.modules) return [];
    const list = [];
    topic.modules.forEach((mod) => {
      mod.chapters.forEach((ch) => {
        list.push(Object.assign({}, ch, { moduleTitle: mod.title }));
      });
    });
    return list;
  }

  global.EIA_CATALOG = {
    TOPICS,
    getTopic: function (id) { return TOPICS.find((t) => t.id === id); },
    getAllChapters
  };
})(window);
