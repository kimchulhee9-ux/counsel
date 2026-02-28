import React, { useState, useEffect } from 'react';
import './index.css';

// Simple Icons using SVG to avoid dependency issues if any
const PlusIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
);

const TrashIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
);

const App = () => {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', location: '' });

  // Load items from localStorage
  useEffect(() => {
    const savedItems = localStorage.getItem('lost_items');
    if (savedItems) {
      setItems(JSON.parse(savedItems));
    }
  }, []);

  // Save items to localStorage
  useEffect(() => {
    localStorage.setItem('lost_items', JSON.stringify(items));
  }, [items]);

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItem.name || !newItem.location) return;

    const item = {
      id: Date.now(),
      name: newItem.name,
      location: newItem.location,
      date: new Date().toLocaleString('ko-KR'),
    };

    setItems([item, ...items]);
    setNewItem({ name: '', location: '' });
    setIsModalOpen(false);
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <header className="header animate-fade-in">
        <h1 className="title">어디 뒀더라?</h1>
        <p className="subtitle">물건을 발견한 장소를 기록하고 찾아보세요.</p>
      </header>

      <div className="search-container animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <div className="search-wrapper glass-panel">
          <SearchIcon />
          <input
            type="text"
            placeholder="기억 안 나는 물건을 검색하세요..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="items-list">
        {filteredItems.length > 0 ? (
          filteredItems.map((item, index) => (
            <div 
              key={item.id} 
              className="glass-panel item-card animate-fade-in"
              style={{ animationDelay: `${0.1 * (index + 2)}s` }}
            >
              <div className="item-info">
                <h3>{item.name}</h3>
                <p className="location">📍 {item.location}</p>
                <span className="date">{item.date}</span>
              </div>
              <button className="delete-btn" onClick={() => deleteItem(item.id)}>
                <TrashIcon />
              </button>
            </div>
          ))
        ) : (
          <div className="empty-state glass-panel animate-fade-in">
            <p>{searchTerm ? "검색 결과가 없습니다." : "기록된 물건이 없습니다."}</p>
          </div>
        )}
      </div>

      <button className="fab" onClick={() => setIsModalOpen(true)}>
        <PlusIcon />
      </button>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content glass-panel animate-fade-in">
            <h2>새 물건 기록하기</h2>
            <form onSubmit={handleAddItem}>
              <div className="input-group">
                <label>물건 이름</label>
                <input
                  autoFocus
                  type="text"
                  placeholder="예: 안경, 자동차 키"
                  value={newItem.name}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                />
              </div>
              <div className="input-group">
                <label>발견/보관 장소</label>
                <input
                  type="text"
                  placeholder="예: 거실 소파 밑, 현관 바구니"
                  value={newItem.location}
                  onChange={(e) => setNewItem({ ...newItem, location: e.target.value })}
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setIsModalOpen(false)}>취소</button>
                <button type="submit" className="save-btn">기록 저장</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .header { text-align: center; margin-bottom: 2rem; }
        .title { font-size: 2.5rem; font-weight: 600; background: linear-gradient(45deg, var(--accent-primary), var(--accent-secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 0.5rem; }
        .subtitle { color: var(--text-secondary); }

        .search-container { margin-bottom: 2rem; }
        .search-wrapper { display: flex; align-items: center; padding: 0.8rem 1.2rem; gap: 0.8rem; }
        .search-wrapper input { background: transparent; border: none; outline: none; color: white; width: 100%; font-size: 1rem; }
        .search-wrapper svg { color: var(--text-secondary); }

        .items-list { display: flex; flex-direction: column; gap: 1rem; padding-bottom: 5rem; }
        .item-card { display: flex; justify-content: space-between; align-items: center; padding: 1.5rem; transition: transform 0.2s, background 0.2s; }
        .item-card:hover { transform: translateY(-4px); background: rgba(255, 255, 255, 0.08); }
        .item-info h3 { margin-bottom: 0.5rem; font-size: 1.25rem; font-weight: 600; color: var(--accent-primary); }
        .location { margin-bottom: 0.5rem; color: var(--text-primary); }
        .date { font-size: 0.8rem; color: var(--text-secondary); }

        .delete-btn { background: transparent; border: none; color: var(--text-secondary); cursor: pointer; padding: 0.5rem; border-radius: 50%; transition: color 0.2s, background 0.2s; }
        .delete-btn:hover { color: var(--danger); background: rgba(255, 77, 77, 0.1); }

        .empty-state { padding: 3rem; text-align: center; color: var(--text-secondary); font-style: italic; }

        .fab { position: fixed; bottom: 2rem; right: 2rem; width: 64px; height: 64px; border-radius: 32px; background: linear-gradient(45deg, var(--accent-primary), var(--accent-secondary)); border: none; color: white; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 20px rgba(0, 242, 255, 0.4); transition: transform 0.2s; z-index: 10; }
        .fab:hover { transform: scale(1.1) rotate(90deg); }

        .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(4px); display: flex; align-items: center; justify-content: center; z-index: 100; padding: 1rem; }
        .modal-content { max-width: 500px; width: 100%; padding: 2rem; }
        .modal-content h2 { margin-bottom: 1.5rem; }
        .input-group { margin-bottom: 1.5rem; }
        .input-group label { display: block; margin-bottom: 0.5rem; color: var(--text-secondary); font-size: 0.9rem; }
        .input-group input { width: 100%; padding: 0.8rem 1rem; background: rgba(255,255,255,0.05); border: 1px solid var(--glass-border); border-radius: 12px; color: white; outline: none; }
        .input-group input:focus { border-color: var(--accent-primary); }

        .modal-actions { display: flex; gap: 1rem; justify-content: flex-end; margin-top: 2rem; }
        .cancel-btn, .save-btn { padding: 0.8rem 1.5rem; border-radius: 12px; border: none; cursor: pointer; font-weight: 600; transition: opacity 0.2s; }
        .cancel-btn { background: transparent; color: var(--text-secondary); }
        .save-btn { background: var(--accent-primary); color: #000; }
        .save-btn:hover, .cancel-btn:hover { opacity: 0.8; }
      `}</style>
    </div>
  );
};

export default App;
