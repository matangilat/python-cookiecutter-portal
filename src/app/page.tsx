import Link from 'next/link';
import { Rocket, BookOpen, Plus } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <nav className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <Rocket className="h-8 w-8 text-indigo-600" />
              <span className="ml-2 text-xl font-bold text-gray-900 dark:text-white">
                Cookiecutter Portal
              </span>
            </div>
            <div className="flex space-x-4">
              <Link
                href="/catalog"
                className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 px-3 py-2 rounded-md text-sm font-medium"
              >
                Catalog
              </Link>
              <Link
                href="/create"
                className="bg-indigo-600 text-white hover:bg-indigo-700 px-4 py-2 rounded-md text-sm font-medium"
              >
                Create Microservice
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Microservice Template Portal
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Build production-ready microservices with pluggable infrastructure.
            Choose your stack and deploy with confidence.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Link
            href="/catalog"
            className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
          >
            <BookOpen className="h-12 w-12 text-indigo-600 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Service Catalog
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Browse available services including databases, queues, caches, and monitoring tools.
            </p>
          </Link>

          <Link
            href="/create"
            className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
          >
            <Plus className="h-12 w-12 text-green-600 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Create Microservice
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Generate a new microservice with your chosen framework and infrastructure.
            </p>
          </Link>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
            <Rocket className="h-12 w-12 text-purple-600 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Quick Deploy
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Kubernetes-ready with CI/CD pipelines, monitoring, and health checks built-in.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Features
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">🎯 Multiple Frameworks</h3>
              <p className="text-gray-600 dark:text-gray-300">FastAPI or Flask</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">💾 Database Options</h3>
              <p className="text-gray-600 dark:text-gray-300">PostgreSQL, MySQL, MongoDB</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">📮 Queue Options</h3>
              <p className="text-gray-600 dark:text-gray-300">Kafka, RabbitMQ, SQS</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">🗄️ Cache Options</h3>
              <p className="text-gray-600 dark:text-gray-300">Redis, Memcached</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">📊 Monitoring</h3>
              <p className="text-gray-600 dark:text-gray-300">Prometheus & Grafana</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">⚙️ CI/CD Ready</h3>
              <p className="text-gray-600 dark:text-gray-300">GitHub Actions, GitLab CI</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white dark:bg-gray-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-600 dark:text-gray-400">
            © 2024 Cookiecutter Microservice Portal. Built with Next.js
          </p>
        </div>
      </footer>
    </div>
  );
}
