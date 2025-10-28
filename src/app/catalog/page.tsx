'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Database, MessageSquare, Zap, BarChart3, Server, ChevronLeft } from 'lucide-react';

interface Service {
  id: string;
  name: string;
  category: 'database' | 'queue' | 'cache' | 'monitoring' | 'framework';
  description: string;
  icon: any;
  features: string[];
  deployable: boolean;
}

const services: Service[] = [
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'database',
    description: 'Powerful, open-source relational database',
    icon: Database,
    features: ['ACID compliance', 'Advanced indexing', 'JSON support', 'Full-text search'],
    deployable: true,
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'database',
    description: 'Popular open-source relational database',
    icon: Database,
    features: ['High performance', 'Replication', 'Partitioning', 'ACID transactions'],
    deployable: true,
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'database',
    description: 'Document-oriented NoSQL database',
    icon: Database,
    features: ['Flexible schema', 'Horizontal scaling', 'Aggregation framework', 'Geospatial queries'],
    deployable: true,
  },
  {
    id: 'kafka',
    name: 'Apache Kafka',
    category: 'queue',
    description: 'Distributed streaming platform',
    icon: MessageSquare,
    features: ['High throughput', 'Fault tolerance', 'Stream processing', 'Event sourcing'],
    deployable: true,
  },
  {
    id: 'rabbitmq',
    name: 'RabbitMQ',
    category: 'queue',
    description: 'Reliable message broker',
    icon: MessageSquare,
    features: ['Multiple protocols', 'Flexible routing', 'Clustering', 'Management UI'],
    deployable: true,
  },
  {
    id: 'sqs',
    name: 'Amazon SQS',
    category: 'queue',
    description: 'Fully managed message queuing service',
    icon: MessageSquare,
    features: ['Serverless', 'Auto-scaling', 'Dead letter queues', 'Message encryption'],
    deployable: false,
  },
  {
    id: 'redis',
    name: 'Redis',
    category: 'cache',
    description: 'In-memory data structure store',
    icon: Zap,
    features: ['Sub-millisecond latency', 'Multiple data structures', 'Pub/Sub', 'Persistence options'],
    deployable: true,
  },
  {
    id: 'memcached',
    name: 'Memcached',
    category: 'cache',
    description: 'High-performance distributed caching',
    icon: Zap,
    features: ['Simple key-value', 'Fast performance', 'LRU eviction', 'Multi-threaded'],
    deployable: true,
  },
  {
    id: 'prometheus',
    name: 'Prometheus',
    category: 'monitoring',
    description: 'Metrics collection and alerting',
    icon: BarChart3,
    features: ['Time-series DB', 'PromQL', 'Service discovery', 'Alerting'],
    deployable: true,
  },
  {
    id: 'grafana',
    name: 'Grafana',
    category: 'monitoring',
    description: 'Metrics visualization and dashboards',
    icon: BarChart3,
    features: ['Rich dashboards', 'Multiple data sources', 'Alerting', 'Plugins'],
    deployable: true,
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'framework',
    description: 'Modern, fast Python web framework',
    icon: Server,
    features: ['Auto OpenAPI docs', 'Type hints', 'Async support', 'High performance'],
    deployable: false,
  },
  {
    id: 'flask',
    name: 'Flask',
    category: 'framework',
    description: 'Lightweight Python web framework',
    icon: Server,
    features: ['Minimal core', 'Flexible', 'Extensions', 'Well documented'],
    deployable: false,
  },
];

export default function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Services' },
    { id: 'framework', name: 'Frameworks' },
    { id: 'database', name: 'Databases' },
    { id: 'queue', name: 'Message Queues' },
    { id: 'cache', name: 'Caching' },
    { id: 'monitoring', name: 'Monitoring' },
  ];

  const filteredServices = selectedCategory === 'all' 
    ? services 
    : services.filter(s => s.category === selectedCategory);

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      database: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      queue: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      cache: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      monitoring: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      framework: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <nav className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link href="/" className="flex items-center text-indigo-600 hover:text-indigo-700">
              <ChevronLeft className="h-5 w-5" />
              <span className="ml-1">Back to Home</span>
            </Link>
            <Link
              href="/create"
              className="bg-indigo-600 text-white hover:bg-indigo-700 px-4 py-2 rounded-md text-sm font-medium"
            >
              Create Microservice
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Service Catalog
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Browse and select services for your microservice
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === category.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <Icon className="h-10 w-10 text-indigo-600" />
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(service.category)}`}>
                    {service.category}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {service.name}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {service.description}
                </p>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Features:
                  </h4>
                  <ul className="space-y-1">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-gray-600 dark:text-gray-300 flex items-start">
                        <span className="text-indigo-600 mr-2">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {service.deployable && (
                  <div className="flex items-center text-sm text-green-600 dark:text-green-400">
                    <span className="mr-1">✓</span>
                    Deployable with template
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
