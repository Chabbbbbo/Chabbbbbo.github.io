import type { Project } from '../types';

/** Same order as the work history. The page shows them in this order. */
export const projects: Project[] = [
  {
    id: 'ota',
    name: 'Edge device remote update system (OTA) backend',
    period: '2026.07 – 2026.12',
    role: 'Software Engineer',
    stack: ['Rust', 'PostgreSQL', 'SQLite'],
    summary:
      'A software deployment system in which field devices poll the server periodically and pick up update commands (owned the whole service)',
    overview: 'ota-overview',
    cases: [
      {
        id: 'ota-trips',
        title: 'Device polling query optimization',
        metric: 'PostgreSQL round trips 9 → 2-3',
        problem:
          'Polling requests grow with the number of devices, so the DB round trips per poll translate directly into server load (9 round trips even when there was no update)',
        solution:
          'Reduced the round trips step by step. SQL statements had been run separately to keep the order "clean up expired commands → claim new commands"; the order condition was moved into the WHERE clause so the statements work regardless of execution order. On that basis, command delivery and history logging were merged into a single SQL statement using data-modifying CTEs, and the explicit transaction for polling was removed',
        result:
          'Reduced to 2 round trips with no command to deliver and 3 with one (measured from PostgreSQL statement logs), lowering DB load and improving response time',
        figure: 'round-trips',
      },
      {
        id: 'ota-deadlock',
        title: 'Deadlock removal',
        metric: 'Circular wait removed',
        problem:
          'Command delivery and status reporting acquired locks on two tables in opposite orders, so concurrent requests waited on each other’s locks in a cycle',
        solution:
          'Instead of adding a lock-ordering rule, removed the device-table lock from the status report path (device liveness is no longer stored in the table but computed at query time)',
        result:
          'Circular wait removed. Verified with a test that runs two requests on the same device concurrently; any remaining deadlock, serialization failure, or DB busy is answered with 503 and a retry hint (5 seconds)',
        figure: 'deadlock',
      },
      {
        id: 'ota-bloat',
        title: 'Less write load and smaller indexes',
        metric: 'Dead tuples 20K → 0',
        problem:
          'Every poll updated the device’s last-seen time, and since PostgreSQL does not remove old row versions immediately, dead tuples accumulated',
        solution:
          'Skipped the last-seen update for devices that polled again within 30 seconds, and applied a partial index that excludes completed commands, which polling never looks up',
        result:
          'Dead tuples 20K → 0, table size 1,240 kB → 64 kB, index size 1,880 kB → 16 kB (dead tuples and table: reproduction test with 1,000 devices polling for 100 seconds; index: 200K completed and 50 pending commands). Losing 30 seconds of last-seen precision is acceptable because disconnection is judged in minutes',
        figure: 'bloat',
      },
    ],
  },
  {
    id: 'sensor',
    name: 'Sensor data collection system for H*’s overseas sites',
    period: '2025.03 – 2025.06',
    role: 'Data Engineer',
    stack: ['Python', 'FastAPI', 'MySQL', 'MSSQL', 'AWS Lambda'],
    summary:
      'A server that stores weather sensor readings sent by field weather stations, together with local forecasts received through an API (owned the whole service)',
    overview: 'sensor-overview',
    cases: [
      {
        id: 'sensor-resend',
        title: 'Re-collecting missing data',
        metric: 'Last 3 days of gaps re-collected',
        problem:
          'When the network dropped, the 1-minute readings for that period were lost, and there was no way to tell which minutes were missing',
        solution:
          'Recorded the receive status of each measurement time separately from the readings. When a station asks, the server finds the minutes with no record in the last 3 days, and the station resends only those minutes (stored by overwrite)',
        result: 'Only the missing minutes are re-collected. Receiving the same data again creates no duplicates',
        figure: 'resend',
      },
      {
        id: 'sensor-latency',
        title: 'DB writes off the response path',
        metric: 'Immediate response, load test',
        problem:
          'The server answered stations only after writing to two databases. When many stations sent at once and the databases slowed down, responses exceeded the stations’ wait limit; the stations treated this as failure and resent the same data, adding even more load',
        solution:
          'Respond right after validating the request and write to the databases in the background. If a write fails, the receive record is rolled back too, so the data becomes a target for re-collection. Load-tested by reproducing concurrent sends from many virtual stations with AWS Lambda and Amazon EventBridge',
        result: 'Immediate responses regardless of DB speed. Data that failed to save is recovered through re-collection',
        figure: 'latency',
      },
    ],
  },
  {
    id: 'factory',
    name: 'Smart Factory real-time data ingestion pipeline',
    period: '2024.07 – 2024.10',
    role: 'Data Engineer',
    stack: ['Python', 'Airflow', 'Zenoh', 'AWS', 'GitHub Actions'],
    summary:
      'A real-time ingestion pipeline that receives image and sensor data from a Smart Factory floor and stores it in S3 and InfluxDB (owned the collection and storage logic, the Airflow workflow from path registration to starting the collector, the Zenoh collector container, and deployment)',
    overview: 'factory-overview',
    cases: [
      {
        id: 'factory-connector',
        title: 'Pub/sub-based ingestion',
        metric: 'New devices added by config only',
        problem:
          'Image and sensor data from the floor had to be collected and kept in real time, but the same collection and storage logic was repeated for every topic, so code grew with each new device',
        solution:
          'Built a pipeline that receives data through publish/subscribe and stores it in Amazon S3 and InfluxDB. Modularized the repeated collection and storage logic into a shared connector and moved per-device differences into configuration',
        result: 'Received data is written to S3 and InfluxDB immediately. New devices are added by changing configuration, with no code change',
        figure: 'connector',
      },
      {
        id: 'factory-config',
        title: 'Collection config separated from the image',
        metric: 'No more image rebuilds',
        problem:
          'The collection config was baked in at image build time, so every new collection path required rebuilding and redeploying the container image',
        solution:
          'Separated the frequently changing config from the program. The container reads the collection config from S3 when it starts on ECS Fargate, and Airflow handles config changes and redeployment',
        result: 'Registering a path triggers only a redeploy, with no image rebuild',
        figure: 'config',
      },
      {
        id: 'factory-workflow',
        title: 'Event-driven ingestion workflow',
        metric: 'Register → start → report status',
        problem: 'After a collection path was registered, preparing storage, applying the config, and restarting the service were done by hand',
        solution:
          'Split the work into a branching workflow that receives path registration events and decides the job type, and one workflow per job type. Connected ECS redeployment through GitHub Actions and status reporting in Airflow, and kept "redeploy requested" separate from "redeploy finished"',
        result:
          'A new job type only needs a new job workflow. The status is reported as "running" only after the deployment is confirmed complete',
        figure: 'workflow',
      },
    ],
  },
  {
    id: 'catalog',
    name: 'Autonomous driving data catalog and natural-language image search',
    period: '2024.01 – 2025.09',
    role: 'Data Engineer',
    stack: ['Python', 'NestJS', 'MySQL', 'Neo4j', 'Airflow', 'AWS'],
    summary:
      'A platform for finding images in natural language and visualizing where data lives and how it relates (owned data source indexing, knowledge graph modeling and loading, and search)',
    overview: 'catalog-overview',
    cases: [
      {
        id: 'catalog-hybrid',
        title: 'Knowledge graph + vector search',
        metric: 'Search accuracy up 30%',
        problem:
          'Dataset information was spread across many files, so it could not be searched with a natural-language sentence such as "scenes with a bicycle and a pedestrian"',
        solution:
          'Used embeddings of attribute text and images, and traversed graph relations from the similar attributes found by vector search, reaching even images with no description (vector search handles similarity, graph traversal handles connections). Standardized the logic for combining filters, intersecting, and deduplicating',
        result:
          'Search accuracy improved 30% on a sampled evaluation set. Registered patent (KR 10-2649675, co-inventor); poster at the KICS Summer Conference 2025',
        figure: 'hybrid',
      },
      {
        id: 'catalog-graph',
        title: 'Large-scale graph modeling and loading',
        metric: '2.63M sensor files · 1.17M labels',
        problem:
          'Scene, sample, sensor file, and label information was split across many JSON files, and loading one record at a time could not handle the full dataset',
        solution:
          'Linked 2.63M sensor files and 1.17M labels by their original IDs. Created ID indexes first and loaded in batches of 1,000, starting from the nodes that others reference',
        result: 'The entire public driving dataset connected into one graph',
        figure: 'graph-model',
      },
      {
        id: 'catalog-labels',
        title: 'One label format across datasets',
        metric: '3M labels from another dataset converted',
        problem: 'Each dataset used a different label format (3D boxes, 2D boxes, lane coordinates), so they could not be stored or searched the same way',
        solution:
          'Projected 3D boxes onto the image with the camera intrinsics and turned them into outlines, dropping boxes that were off-screen or occluded. Brought 2D boxes and lane coordinates into the same format, and normalized image coordinates to 0–1 by image size',
        result:
          'Converted 3M labels from a separate dataset into the same format. Datasets with different formats are linked to the same detection (1.17M) and outline (1.06M) nodes in the graph and searched together',
        figure: 'labels',
      },
      {
        id: 'catalog-s3',
        title: 'S3 object metadata index',
        metric: 'Each object identifiable',
        problem:
          'The whole file list was stored as a string in a single DB column, so individual files could not be referenced. S3 object listing stopped at 1,000 items, and a single error stopped the whole collection',
        solution:
          'Switched to a table with one row per object. Applied pagination to S3 object listing and per-object error handling so failures are logged and collection continues. Removed the AWS access key from API responses and served downloads through presigned URLs valid for 10 minutes',
        result: 'Search and download use the same ID. Files download directly from S3 without passing through the server',
        table: {
          head: ['', 'Before', 'After'],
          rows: [
            ['Storage unit', 'One DB column per data source', 'One row per object'],
            ['After 1,000 items', 'Missed', 'Full listing with pagination'],
            ['One failure', 'Whole range stops', 'Logged, collection continues'],
            ['Download', 'AWS access key exposed in response', '10-minute presigned URL, key removed'],
          ],
        },
      },
    ],
  },
];
