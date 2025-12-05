import React from 'react';
import Card from '../components/Card';
import { PRESET_AUDIENCES } from '../types';
import { Link } from 'react-router-dom';

const Audience: React.FC = () => {
  return (
    <div className="space-y-8 animate-slide-up">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-display font-bold gradient-text mb-4">Audience Personas</h1>
        <p className="text-gray-600">
          Understand who you are targeting. Use these presets or generate your own synthetic data in the generator.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PRESET_AUDIENCES.map((persona, index) => (
          <Card key={persona.id} className="hover:-translate-y-2 group h-full flex flex-col">
            <div className={`w-16 h-16 rounded-2xl ${persona.color} flex items-center justify-center text-3xl mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
              {persona.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{persona.name}</h3>
            <p className="text-gray-500 text-sm flex-grow">{persona.description}</p>
            <div className="mt-4 pt-4 border-t border-gray-100">
                <Link to="/generator">
                    <button className="text-sm font-bold text-primary hover:text-purple-700 transition-colors">
                        Target this Persona →
                    </button>
                </Link>
            </div>
          </Card>
        ))}
        
        {/* 'Create New' Placeholder */}
        <Link to="/generator" className="block h-full">
            <div className="h-full border-2 border-dashed border-primary/30 rounded-3xl flex flex-col items-center justify-center p-6 text-center hover:bg-white/30 transition-all cursor-pointer group">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-2xl mb-4 text-gray-400 group-hover:bg-primary group-hover:text-white transition-colors">
                    +
                </div>
                <h3 className="text-lg font-bold text-gray-600 group-hover:text-primary transition-colors">Create Custom</h3>
                <p className="text-xs text-gray-400 mt-2">Generate synthetic audience data based on your product.</p>
            </div>
        </Link>
      </div>
    </div>
  );
};

export default Audience;