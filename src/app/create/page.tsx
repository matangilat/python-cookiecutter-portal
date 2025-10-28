'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, Download, Copy, Check } from 'lucide-react';

interface FormData {
  project_name: string;
  project_description: string;
  author_name: string;
  author_email: string;
  web_framework: string;
  database_type: string;
  deploy_database: string;
  queue_type: string;
  deploy_queue: string;
  cache_type: string;
  deploy_cache: string;
  enable_metrics: string;
  enable_node_exporter: string;
  enable_tracing: string;
  deploy_monitoring_stack: string;
  use_async_workers: string;
  python_version: string;
  docker_registry: string;
  kubernetes_namespace: string;
  include_ci_cd: string;
}

export default function CreatePage() {
  const [formData, setFormData] = useState<FormData>({
    project_name: 'my-microservice',
    project_description: 'A microservice built with the template',
    author_name: '',
    author_email: '',
    web_framework: 'fastapi',
    database_type: 'postgresql',
    deploy_database: 'yes',
    queue_type: 'kafka',
    deploy_queue: 'yes',
    cache_type: 'redis',
    deploy_cache: 'yes',
    enable_metrics: 'yes',
    enable_node_exporter: 'yes',
    enable_tracing: 'yes',
    deploy_monitoring_stack: 'yes',
    use_async_workers: 'yes',
    python_version: '3.11',
    docker_registry: 'ghcr.io/yourorg',
    kubernetes_namespace: 'default',
    include_ci_cd: 'github-actions',
  });

  const [showCommand, setShowCommand] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const generateCommand = () => {
    const args = Object.entries(formData)
      .map(([key, value]) => `${key}="${value}"`)
      .join(' ');
    
    return `cookiecutter https://github.com/matangilat/python-cookiecutter-microservice --no-input ${args}`;
  };

  const handleGenerate = () => {
    setShowCommand(true);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generateCommand());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
              href="/catalog"
              className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 px-3 py-2 rounded-md text-sm font-medium"
            >
              View Catalog
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Create Microservice
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Configure your microservice and generate the template
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <form className="space-y-6">
            {/* Project Info */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Project Information
              </h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Project Name
                  </label>
                  <input
                    type="text"
                    name="project_name"
                    value={formData.project_name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Author Name
                  </label>
                  <input
                    type="text"
                    name="author_name"
                    value={formData.author_name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    name="project_description"
                    value={formData.project_description}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Author Email
                  </label>
                  <input
                    type="email"
                    name="author_email"
                    value={formData.author_email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
            </div>

            {/* Framework */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Web Framework
              </h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Framework
                </label>
                <select
                  name="web_framework"
                  value={formData.web_framework}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="fastapi">FastAPI</option>
                  <option value="flask">Flask</option>
                </select>
              </div>
            </div>

            {/* Database */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Database
              </h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Database Type
                  </label>
                  <select
                    name="database_type"
                    value={formData.database_type}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="postgresql">PostgreSQL</option>
                    <option value="mysql">MySQL</option>
                    <option value="mongodb">MongoDB</option>
                    <option value="none">None</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Deploy Database
                  </label>
                  <select
                    name="deploy_database"
                    value={formData.deploy_database}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Queue */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Message Queue
              </h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Queue Type
                  </label>
                  <select
                    name="queue_type"
                    value={formData.queue_type}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="kafka">Kafka</option>
                    <option value="rabbitmq">RabbitMQ</option>
                    <option value="sqs">Amazon SQS</option>
                    <option value="none">None</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Deploy Queue
                  </label>
                  <select
                    name="deploy_queue"
                    value={formData.deploy_queue}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Cache */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Cache
              </h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Cache Type
                  </label>
                  <select
                    name="cache_type"
                    value={formData.cache_type}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="redis">Redis</option>
                    <option value="memcached">Memcached</option>
                    <option value="none">None</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Deploy Cache
                  </label>
                  <select
                    name="deploy_cache"
                    value={formData.deploy_cache}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Monitoring & Observability */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Monitoring & Observability
              </h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Enable Metrics
                  </label>
                  <select
                    name="enable_metrics"
                    value={formData.enable_metrics}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Enable Node Exporter
                  </label>
                  <select
                    name="enable_node_exporter"
                    value={formData.enable_node_exporter}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Enable Tracing
                  </label>
                  <select
                    name="enable_tracing"
                    value={formData.enable_tracing}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Deploy Monitoring Stack
                  </label>
                  <select
                    name="deploy_monitoring_stack"
                    value={formData.deploy_monitoring_stack}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Advanced Configuration */}
            <div className="pb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Advanced Configuration
              </h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Use Async Workers
                  </label>
                  <select
                    name="use_async_workers"
                    value={formData.use_async_workers}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Python Version
                  </label>
                  <input
                    type="text"
                    name="python_version"
                    value={formData.python_version}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Docker Registry
                  </label>
                  <input
                    type="text"
                    name="docker_registry"
                    value={formData.docker_registry}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Kubernetes Namespace
                  </label>
                  <input
                    type="text"
                    name="kubernetes_namespace"
                    value={formData.kubernetes_namespace}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    CI/CD Pipeline
                  </label>
                  <select
                    name="include_ci_cd"
                    value={formData.include_ci_cd}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="github-actions">GitHub Actions</option>
                    <option value="gitlab-ci">GitLab CI</option>
                    <option value="none">None</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Generate Button */}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleGenerate}
                className="bg-indigo-600 text-white hover:bg-indigo-700 px-6 py-3 rounded-lg font-medium flex items-center"
              >
                <Download className="h-5 w-5 mr-2" />
                Generate Command
              </button>
            </div>
          </form>

          {/* Generated Command */}
          {showCommand && (
            <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Generated Command
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Copy and run this command in your terminal to generate the microservice:
              </p>
              <div className="relative">
                <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
                  <code>{generateCommand()}</code>
                </pre>
                <button
                  onClick={handleCopy}
                  className="absolute top-2 right-2 bg-gray-700 hover:bg-gray-600 text-white px-3 py-2 rounded flex items-center text-sm"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 mr-1" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 mr-1" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              
              <div className="mt-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 dark:text-blue-200 mb-2">
                  Next Steps:
                </h3>
                <ol className="list-decimal list-inside space-y-2 text-blue-800 dark:text-blue-300">
                  <li>Install cookiecutter if you haven't already: <code className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded">pip install cookiecutter</code></li>
                  <li>Run the generated command in your terminal</li>
                  <li>Navigate to the created project directory</li>
                  <li>Follow the README.md for setup instructions</li>
                </ol>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
