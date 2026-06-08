import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-white shadow-md fixed w-full z-10">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">DA</span>
          </div>
          <span className="text-xl font-bold text-gray-800">DataLearn</span>
        </Link>
        
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium">首页</Link>
          <Link to="/courses" className="text-gray-700 hover:text-blue-600 font-medium">课程</Link>
          <Link to="/learning" className="text-gray-700 hover:text-blue-600 font-medium">Python测试器</Link>
          <Link to="/projects" className="text-gray-700 hover:text-blue-600 font-medium">实训项目</Link>
          <Link to="/achievements" className="text-gray-700 hover:text-blue-600 font-medium">成就</Link>
          <Link to="/profile" className="text-gray-700 hover:text-blue-600 font-medium">个人中心</Link>
        </div>
        
        <div className="flex items-center space-x-4">
          <Link to="/auth" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            登录/注册
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;