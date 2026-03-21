import { useState } from 'react';
import File1 from './components/1';
import File2 from './components/2';
import File3 from './components/3';
import File4 from './components/4';
import File5 from './components/5';
import File6 from './components/6';
import File7 from './components/7';
import File8 from './components/8';
import File9 from './components/9';
import File10 from './components/10';
import ColorPalette from './components/App';
import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('menu');

  const components = [
    { id: '1', label: '1.动态文本显示', component: File1 },
    { id: '2', label: '2.组件组合与Props', component: File2 },
    { id: '3', label: '3.计数器应用', component: File3 },
    { id: '4', label: '4.待办事项列表', component: File4 },
    { id: '5', label: '5.动态图片库', component: File5 },
    { id: '6', label: '6.注册表单验证', component: File6 },
    { id: '7', label: '7.个人资料卡片', component: File7 },
    { id: '8', label: '8.任务提醒应用', component: File8 },
    { id: '9', label: '9.React Router应用', component: File9 },
    { id: '10', label: '10.API数据获取', component: File10 },
    // { id: 'app', label: '11.颜色选择器', component: ColorPalette },
  ];

  const ActiveComponent = components.find(c => c.id === activeTab)?.component;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>React 学习项目 - ReactFormValidator</h1>
        <p>包含 10 个 React 学习示例</p>
      </header>

      <div className="app-wrapper">
        {/* 侧边栏菜单 */}
        <nav className="sidebar">
          <h3>项目列表</h3>
          <ul className="menu-list">
            {components.map(comp => (
              <li key={comp.id}>
                <button
                  className={`menu-btn ${activeTab === comp.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(comp.id)}
                >
                  {comp.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* 内容区 */}
        <main className="content">
          {activeTab === 'menu' ? (
            <div className="welcome">
              <h2>欢迎来到 ReactFormValidator</h2>
              <p>选择左侧项目开始学习 React！</p>
            </div>
          ) : (
            <div className="component-wrapper">
              {ActiveComponent && <ActiveComponent />}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}