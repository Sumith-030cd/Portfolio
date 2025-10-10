"use client";

import EmailJSTester from '../components/EmailJSTester';

export default function TestPage() {
  return (
    <div className="min-h-screen bg-gray-900 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-center text-white mb-8">EmailJS Test Page</h1>
        <EmailJSTester />
      </div>
    </div>
  );
}