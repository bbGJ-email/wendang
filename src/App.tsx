import { BrowserRouter as Router, Routes, Route, Link, useParams } from 'react-router-dom'
import { Layout } from 'antd'
import './App.css'
import EditorPage from './pages/EditorPage'
import ViewPage from './pages/ViewPage'

const { Header, Content } = Layout

function HomePage() {
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">欢迎使用星空文档</h1>
      <p className="text-center text-gray-600 mb-8">
        一个简单、美观的Markdown文档编辑和分享工具
      </p>
      <div className="flex justify-center">
        <Link to="/editor">
          <button 
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105"
          >
            创建新文档
          </button>
        </Link>
      </div>
      
      <div className="mt-12">
        <h2 className="text-xl font-bold mb-4 text-center">示例文档</h2>
        <p className="text-center text-gray-600 mb-4">
          查看一个示例文档，了解星空文档的功能
        </p>
        <div className="flex justify-center">
          <Link to="/view/example">
            <button 
              className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105"
            >
              查看示例文档
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <Router>
      <Layout className="min-h-screen">
        <Header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold hover:opacity-90">
            星空文档
          </Link>
          <div>创建和分享美丽的Markdown文档</div>
        </Header>
        <Content className="p-4">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/editor" element={<EditorPage />} />
            <Route path="/view/:docId" element={<ViewPageWrapper />} />
          </Routes>
        </Content>
      </Layout>
    </Router>
  )
}

// ViewPage包装组件，用于从URL参数中获取docId
function ViewPageWrapper() {
  const params = useParams<{ docId: string }>();
  return <ViewPage docId={params.docId || ''} />;
}

export default App