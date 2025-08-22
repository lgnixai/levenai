import React, { useContext, useEffect, useCallback, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Layout, Toast, Modal, Button, Input, List, Typography, Spin, Empty, Card, Chat } from '@douyinfe/semi-ui';
import { IconPlus, IconDelete, IconEdit } from '@douyinfe/semi-icons';
import { MessageSquare } from 'lucide-react';
import { API } from '../../helpers/api.js';
// Context
import { UserContext } from '../../context/User/index.js';
import { useIsMobile } from '../../hooks/useIsMobile.js';

// hooks
import { useApiRequest } from '../../hooks/useApiRequest.js';

// Constants and utils
import {
  MESSAGE_ROLES,
  ERROR_MESSAGES
} from '../../constants/playground.constants.js';
import {
  getLogo,
  stringToColor,
  buildMessageContent,
  createMessage,
  createLoadingAssistantMessage,
  getTextContent,
  buildApiPayload
} from '../../helpers';

// Components
import ChatArea from '../../components/playground/ChatArea.js';
import FloatingButtons from '../../components/playground/FloatingButtons.js';

const { Sider, Content } = Layout;
const { Text, Title } = Typography;

// 生成头像
const generateAvatarDataUrl = (username) => {
  if (!username) {
    return 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/docs-icon.png';
  }
  const firstLetter = username[0].toUpperCase();
  const bgColor = stringToColor(username);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="16" fill="${bgColor}" />
      <text x="50%" y="50%" dominant-baseline="central" text-anchor="middle" font-size="16" fill="#ffffff" font-family="sans-serif">${firstLetter}</text>
    </svg>
  `;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
};

const Topic = () => {
  const { t } = useTranslation();
  const [userState] = useContext(UserContext);
  const isMobile = useIsMobile();
  const styleState = { isMobile };

  // 状态管理
  const [sessions, setSessions] = useState([]);
  const [selectedSession, setSelectedSession] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sessionLoading, setSessionLoading] = useState(false);
  const [messageLoading, setMessageLoading] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [showNewSessionModal, setShowNewSessionModal] = useState(false);
  const [newSessionData, setNewSessionData] = useState({
    topic: '',
    model: 'gpt-3.5-turbo',
    channel_id: 1
  });
  
  // ChatArea需要的props
  const inputs = {
    model: selectedSession?.model || 'gpt-3.5-turbo'
  };
  
  const roleInfo = {
    user: {
      name: '用户',
      avatar: generateAvatarDataUrl(userState?.user?.username || 'User')
    },
    assistant: {
      name: 'AI助手',
      avatar: generateAvatarDataUrl('AI')
    }
  };

  // 使用标准的API实例
  const apiRequest = async (url, options = {}) => {
    try {
      const method = options.method || 'GET';
      const data = options.data || (options.body ? JSON.parse(options.body) : undefined);
      
      let response;
      switch (method) {
        case 'GET':
          response = await API.get(url);
          break;
        case 'POST':
          response = await API.post(url, data);
          break;
        case 'PUT':
          response = await API.put(url, data);
          break;
        case 'DELETE':
          response = await API.delete(url);
          break;
        default:
          throw new Error(`不支持的HTTP方法: ${method}`);
      }
      
      return response.data;
    } catch (error) {
      console.error('API请求错误:', error);
      throw error;
    }
  };

  // 聊天区域ref
  const chatRef = useRef(null);

  // 获取用户会话列表
  const fetchSessions = useCallback(async () => {
    setSessionLoading(true);
    try {
      const response = await apiRequest('/api/chat_sessions/user/sessions?page=1&size=50');
      if (response.success) {
        setSessions(response.data.data || []);
      } else {
        Toast.error('获取会话列表失败');
      }
    } catch (error) {
      console.error('获取会话列表错误:', error);
      Toast.error('获取会话列表失败');
    } finally {
      setSessionLoading(false);
    }
  }, []);

  // 消息处理函数
  const onMessageSend = useCallback(async (content) => {
    if (!selectedSession) {
      Toast.error('请先选择一个话题');
      return;
    }

    // 创建用户消息
    const userMessage = createMessage(MESSAGE_ROLES.USER, content);
    const loadingMessage = createLoadingAssistantMessage();

    setMessages(prev => [...prev, userMessage, loadingMessage]);
    setMessageLoading(true);

    try {
      // 创建用户消息到数据库
      const userMessageId = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      await apiRequest('/api/chat_messages/', {
        method: 'POST',
        data: {
          session_id: selectedSession.session_id,
          message_id: userMessageId,
          role: 'user',
          content: content,
          tokens: Math.ceil(content.length / 4),
          cost: 0.0003,
          status: 1,
          error_msg: ''
        }
      });

      // 模拟AI回复
      const aiResponse = `这是对"${content}"的回复。这是一个模拟的AI回复，在实际应用中，这里会调用真实的AI API。`;
      
      // 创建助手消息到数据库
      const assistantMessageId = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      await apiRequest('/api/chat_messages/', {
        method: 'POST',
        data: {
          session_id: selectedSession.session_id,
          message_id: assistantMessageId,
          role: 'assistant',
          content: aiResponse,
          tokens: Math.ceil(aiResponse.length / 4),
          cost: 0.0006,
          status: 1,
          error_msg: ''
        }
      });

      // 更新消息列表
      setMessages(prev => {
        const newMessages = [...prev];
        // 移除加载消息
        newMessages.pop();
        // 添加助手消息
        newMessages.push(createMessage(MESSAGE_ROLES.ASSISTANT, aiResponse));
        return newMessages;
      });

      // 刷新会话列表以更新消息数量
      fetchSessions();
    } catch (error) {
      console.error('发送消息失败:', error);
      Toast.error('发送消息失败');
      // 移除加载消息
      setMessages(prev => prev.slice(0, -1));
    } finally {
      setMessageLoading(false);
    }
  }, [selectedSession, fetchSessions]);

  const onMessageCopy = useCallback((message) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(message.content);
      Toast.success('消息已复制到剪贴板');
    } else {
      Toast.error('复制失败，请手动选择文本复制');
    }
  }, []);

  const onMessageReset = useCallback(() => {
    setMessages([]);
    Toast.success('聊天记录已清空');
  }, []);

  const onMessageDelete = useCallback((messageId) => {
    setMessages(prev => prev.filter(msg => msg.id !== messageId));
    Toast.success('消息已删除');
  }, []);

  const onStopGenerator = useCallback(() => {
    setMessageLoading(false);
    Toast.info('已停止生成');
  }, []);

  const onClearMessages = useCallback(() => {
    setMessages([]);
    Toast.success('聊天记录已清空');
  }, []);

  // 获取会话消息
  const fetchSessionMessages = useCallback(async (sessionId) => {
    if (!sessionId) return;
    
    console.log('获取会话消息:', sessionId);
    setMessageLoading(true);
    try {
      const response = await apiRequest(`/api/chat_messages/session/${sessionId}?page=1&size=100`);
      console.log('消息API响应:', response);
      if (response.success) {
        const messageList = response.data.data || [];
        console.log('原始消息列表:', messageList);
        // 转换为ChatArea需要的消息格式
        const chatMessages = messageList.map((msg, index) => {
          const message = createMessage(msg.role, msg.content, {
            id: String(index + 1),
            createAt: msg.created_time > 0 ? msg.created_time * 1000 : Date.now(),
            status: 'complete',
            reasoningContent: '',
            isReasoningExpanded: false
          });
          return message;
        });
        console.log('转换后的消息:', chatMessages);
        setMessages(chatMessages);
      } else {
        Toast.error('获取消息失败');
      }
    } catch (error) {
      console.error('获取消息错误:', error);
      Toast.error('获取消息失败');
    } finally {
      setMessageLoading(false);
    }
  }, []);

  // 创建新会话
  const createNewSession = async () => {
    if (!newSessionData.topic.trim()) {
      Toast.error('请输入会话主题');
      return;
    }

    setLoading(true);
    try {
      const response = await apiRequest('/api/chat_sessions/', {
        method: 'POST',
        data: newSessionData
      });
      
      if (response.success) {
        Toast.success('创建会话成功');
        setShowNewSessionModal(false);
        setNewSessionData({ topic: '', model: 'gpt-3.5-turbo', channel_id: 1 });
        fetchSessions();
        // 自动选择新创建的会话
        setSelectedSession(response.data);
        setMessages([]);
      } else {
        Toast.error('创建会话失败');
      }
    } catch (error) {
      console.error('创建会话错误:', error);
      Toast.error('创建会话失败');
    } finally {
      setLoading(false);
    }
  };

  // 删除会话
  const deleteSession = async (sessionId) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个会话吗？删除后将无法恢复。',
      onOk: async () => {
        try {
          const response = await apiRequest(`/api/chat_sessions/${sessionId}`, {
            method: 'DELETE'
          });
          
          if (response.success) {
            Toast.success('删除会话成功');
            fetchSessions();
            if (selectedSession && selectedSession.session_id === sessionId) {
              setSelectedSession(null);
              setMessages([]);
            }
          } else {
            Toast.error('删除会话失败');
          }
        } catch (error) {
          console.error('删除会话错误:', error);
          Toast.error('删除会话失败');
        }
      }
    });
  };



  // 选择会话
  const handleSessionSelect = (session) => {
    console.log('选择会话:', session);
    setSelectedSession(session);
    fetchSessionMessages(session.session_id);
  };

  // 初始化
  useEffect(() => {
    // 直接获取会话列表，如果API调用失败会自动处理错误
    fetchSessions();
  }, [fetchSessions]);

  // 渲染会话列表项
  const renderSessionItem = (session) => {
    const isSelected = selectedSession && selectedSession.session_id === session.session_id;
    
    return (
      <div
        key={session.session_id}
        className={`session-item ${isSelected ? 'selected' : ''}`}
        onClick={() => handleSessionSelect(session)}
        style={{
          padding: '10px 12px',
          borderBottom: '1px solid #f0f0f0',
          cursor: 'pointer',
          backgroundColor: isSelected ? '#e6f7ff' : 'transparent',
          borderLeft: isSelected ? '3px solid #1890ff' : '3px solid transparent',
          position: 'relative'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <Text strong style={{ fontSize: '13px', color: '#333', display: 'block', marginBottom: '3px' }}>
              {session.topic}
            </Text>
            <Text type="secondary" style={{ fontSize: '11px', display: 'block', marginBottom: '2px' }}>
              {session.model}
            </Text>
            <Text type="tertiary" style={{ fontSize: '10px' }}>
              {session.total_messages} 条消息 · {new Date(session.last_message_time * 1000).toLocaleString()}
            </Text>
          </div>
          <Button
            type="danger"
            size="small"
            icon={<IconDelete />}
            onClick={(e) => {
              e.stopPropagation();
              deleteSession(session.session_id);
            }}
            style={{ marginLeft: '8px' }}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="mt-[64px]">
      <Layout style={{ height: 'calc(100vh - 64px)', background: '#fff' }}>
        {/* 左侧会话列表 */}
        <Sider
          width={300}
          style={{
            background: '#fff',
            borderRight: '1px solid #f0f0f0',
            overflow: 'hidden'
          }}
        >
        <div style={{ padding: '12px 16px', borderBottom: '1px solid #f0f0f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <Title level={5} style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>话题列表</Title>
            <Button
              type="primary"
              icon={<IconPlus />}
              onClick={() => setShowNewSessionModal(true)}
              size="small"
            >
              新建话题
            </Button>
          </div>
        </div>

        <div style={{ height: 'calc(100vh - 60px)', overflow: 'auto' }}>
          {sessionLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '200px' }}>
              <Spin size="large" />
            </div>
          ) : sessions.length === 0 ? (
            <Empty
              description="暂无会话"
              style={{ marginTop: '60px' }}
            />
          ) : (
            <div>
              {sessions.map(renderSessionItem)}
            </div>
          )}
        </div>
      </Sider>

        {/* 右侧聊天区域 */}
        <Content style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 64px)' }}>
          {selectedSession ? (
            <ChatArea
              chatRef={chatRef}
              message={messages}
              inputs={inputs}
              styleState={styleState}
              showDebugPanel={false}
              roleInfo={roleInfo}
              onMessageSend={onMessageSend}
              onMessageCopy={onMessageCopy}
              onMessageReset={onMessageReset}
              onMessageDelete={onMessageDelete}
              onStopGenerator={onStopGenerator}
              onClearMessages={onClearMessages}
              onToggleDebugPanel={() => {}}
              renderCustomChatContent={() => null}
              renderChatBoxAction={() => null}
            />
          ) : (
            <div style={{ 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center', 
              height: '100%',
              flexDirection: 'column'
            }}>
              <Empty
                description="请选择一个话题开始聊天"
                style={{ marginBottom: '20px' }}
              />
              <Button
                type="primary"
                icon={<IconPlus />}
                onClick={() => setShowNewSessionModal(true)}
              >
                创建新话题
              </Button>
            </div>
          )}
        </Content>
      </Layout>

      {/* 新建会话模态框 */}
      <Modal
        title="创建新话题"
        visible={showNewSessionModal}
        onOk={createNewSession}
        onCancel={() => setShowNewSessionModal(false)}
        confirmLoading={loading}
        width={400}
      >
        <div style={{ marginBottom: '16px' }}>
          <Text strong style={{ display: 'block', marginBottom: '8px' }}>话题名称</Text>
          <Input
            value={newSessionData.topic}
            onChange={(value) => setNewSessionData(prev => ({ ...prev, topic: value }))}
            placeholder="请输入话题名称"
            size="large"
          />
        </div>
        <div style={{ marginBottom: '16px' }}>
          <Text strong style={{ display: 'block', marginBottom: '8px' }}>AI模型</Text>
          <Input
            value={newSessionData.model}
            onChange={(value) => setNewSessionData(prev => ({ ...prev, model: value }))}
            placeholder="请输入AI模型名称"
            size="large"
          />
        </div>
        <div>
          <Text strong style={{ display: 'block', marginBottom: '8px' }}>渠道ID</Text>
          <Input
            value={newSessionData.channel_id}
            onChange={(value) => setNewSessionData(prev => ({ ...prev, channel_id: parseInt(value) || 1 }))}
            placeholder="请输入渠道ID"
            size="large"
            type="number"
          />
        </div>
      </Modal>

      {/* 浮动按钮 */}
      <FloatingButtons 
        styleState={styleState}
        showSettings={false}
        showDebugPanel={false}
        onToggleSettings={() => {}}
        onToggleDebugPanel={() => {}}
      />
    </div>
  );
};

export default Topic;
