'use client';

import React from 'react';
import Link from 'next/link';
import Layout from '@/components/layout/layout';

const masterModules = [
  {
    title: 'Institutions',
    description: 'Manage educational institutions',
    icon: '🏛️',
    href: '/master/institutions',
    color: 'bg-blue-500',
  },
  {
    title: 'Campuses',
    description: 'Manage institution campuses',
    icon: '🏫',
    href: '/master/campuses',
    color: 'bg-green-500',
  },
  {
    title: 'Departments',
    description: 'Manage academic departments',
    icon: '📚',
    href: '/master/departments',
    color: 'bg-purple-500',
  },
  {
    title: 'Programs',
    description: 'Manage academic programs',
    icon: '🎓',
    href: '/master/programs',
    color: 'bg-yellow-500',
  },
  {
    title: 'Academic Years',
    description: 'Manage academic years',
    icon: '📅',
    href: '/master/academic-years',
    color: 'bg-red-500',
  },
  {
    title: 'Seat Matrix',
    description: 'Manage seat allocation matrix',
    icon: '💺',
    href: '/master/seat-matrix',
    color: 'bg-indigo-500',
  },
];

export default function MasterDataPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Master Data Management</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage all your master data including institutions, programs, and seat matrices
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {masterModules.map((module) => (
            <Link
              key={module.title}
              href={module.href}
              className="block bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-center">
                  <div className={`${module.color} rounded-lg p-3 text-white text-2xl`}>
                    {module.icon}
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">{module.title}</h3>
                    <p className="text-sm text-gray-500">{module.description}</p>
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <span className="text-blue-600 text-sm font-medium">Manage →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}