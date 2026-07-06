import { useMemo, useState } from 'react'
import type { Post, Sort, View } from './types'
import {
  BIOS,
  BOARDS,
  CAT_DOTS,
  INITIAL_POSTS,
  colorFor,
  initialFor,
  scoreOf,
} from './data'

const CATEGORIES = ['전체', ...BOARDS]

export default function App() {
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS)
  const [view, setView] = useState<View>('feed')
  const [activeCat, setActiveCat] = useState<string>('전체')
  const [sort, setSort] = useState<Sort>('latest')
  const [selectedId, setSelectedId] = useState<number>(3)
  const [profileName, setProfileName] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeSearch, setActiveSearch] = useState('')
  const [commentDraft, setCommentDraft] = useState('')
  const [formCat, setFormCat] = useState<string>('자유게시판')
  const [formTitle, setFormTitle] = useState('')
  const [formBody, setFormBody] = useState('')

  // ----- navigation -----
  const goFeed = () => {
    setView('feed')
    setActiveSearch('')
    setSearchQuery('')
  }
  const openPost = (id: number) => {
    setPosts((ps) => ps.map((p) => (p.id === id ? { ...p, views: p.views + 1 } : p)))
    setSelectedId(id)
    setCommentDraft('')
    setView('detail')
  }
  const openProfile = (name: string) => {
    setProfileName(name)
    setView('profile')
  }
  const selectCat = (c: string) => {
    setActiveCat(c)
    setActiveSearch('')
    setView('feed')
  }

  // ----- interactions -----
  const toggleLike = (id: number) =>
    setPosts((ps) =>
      ps.map((p) =>
        p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p,
      ),
    )

  const addComment = () => {
    const body = commentDraft.trim()
    if (!body) return
    setPosts((ps) =>
      ps.map((p) =>
        p.id === selectedId
          ? { ...p, comments: [...p.comments, { author: '나', time: '방금 전', body }] }
          : p,
      ),
    )
    setCommentDraft('')
  }

  const submitPost = () => {
    const t = formTitle.trim()
    const b = formBody.trim()
    if (!t || !b) return
    const id = Math.max(0, ...posts.map((p) => p.id)) + 1
    const post: Post = {
      id,
      cat: formCat,
      author: '나',
      time: '방금 전',
      likes: 0,
      views: 1,
      liked: false,
      title: t,
      distance: '',
      pace: '',
      duration: '',
      body: b,
      comments: [],
    }
    setPosts((ps) => [post, ...ps])
    setSelectedId(id)
    setView('detail')
    setFormTitle('')
    setFormBody('')
    setFormCat('자유게시판')
  }

  const runSearch = () => {
    const q = searchQuery.trim()
    setActiveSearch(q)
    setActiveCat('전체')
    setView('feed')
  }

  // ----- derived -----
  const hotThreshold = useMemo(() => {
    const sorted = posts.map(scoreOf).sort((a, b) => b - a)
    return sorted[Math.min(2, posts.length - 1)] ?? 0
  }, [posts])

  const filtered = useMemo(() => {
    let list = posts.slice()
    if (activeCat !== '전체' && !activeSearch) list = list.filter((p) => p.cat === activeCat)
    if (activeSearch) {
      const q = activeSearch.toLowerCase()
      list = list.filter((p) =>
        `${p.title} ${p.body} ${p.cat} ${p.author}`.toLowerCase().includes(q),
      )
    }
    if (sort === 'popular') list = list.slice().sort((a, b) => scoreOf(b) - scoreOf(a))
    return list
  }, [posts, activeCat, activeSearch, sort])

  const popular = useMemo(
    () =>
      posts
        .slice()
        .sort((a, b) => scoreOf(b) - scoreOf(a))
        .slice(0, 5),
    [posts],
  )

  const runners = useMemo(() => {
    const names = [...new Set(posts.map((p) => p.author))]
    const stat = (n: string) => {
      const ps = posts.filter((p) => p.author === n)
      return {
        name: n,
        postCount: ps.length,
        km: Math.round(ps.reduce((a, p) => a + (parseFloat(p.distance) || 0), 0) * 10) / 10,
        likes: ps.reduce((a, p) => a + p.likes, 0),
      }
    }
    return names
      .map(stat)
      .sort((a, b) => b.likes - a.likes)
      .slice(0, 4)
  }, [posts])

  const selected = posts.find((p) => p.id === selectedId) ?? posts[0]

  const profile = useMemo(() => {
    if (!profileName) return null
    const ps = posts.filter((p) => p.author === profileName)
    return {
      name: profileName,
      bio: BIOS[profileName] ?? '저스트런 러너',
      posts: ps,
      postCount: ps.length,
      totalKm: Math.round(ps.reduce((a, p) => a + (parseFloat(p.distance) || 0), 0) * 10) / 10,
      totalLikes: ps.reduce((a, p) => a + p.likes, 0),
    }
  }, [profileName, posts])

  const listTitle = activeSearch
    ? `'${activeSearch}' 검색 결과`
    : activeCat === '전체'
      ? '전체 피드'
      : activeCat
  const listSubtitle = activeSearch
    ? `${filtered.length}개의 글을 찾았어요`
    : `${filtered.length}개의 글 · 함께 달리는 러너들의 이야기`

  return (
    <div>
      <header className="jr-header">
        <div className="jr-header__inner">
          <div className="jr-logo" onClick={goFeed}>
            <span className="jr-logo__mark">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 18 L9.5 11 L14 15 L21 6"
                  stroke="#fff"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            저스트런
          </div>

          <div className="jr-search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="#9aa2b0" strokeWidth="2" />
              <path d="M20 20 L16.5 16.5" stroke="#9aa2b0" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              className="jr-search__input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') runSearch()
              }}
              placeholder="러닝 이야기, 장비, 대회 검색"
            />
          </div>

          <div className="jr-spacer" />

          <button className="jr-btn-primary" onClick={() => setView('write')}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path d="M12 5 V19 M5 12 H19" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
            글쓰기
          </button>

          <div
            className="jr-avatar jr-avatar--nav"
            style={{ background: '#12151a' }}
            title="내 프로필"
            onClick={() => openProfile('나')}
          >
            런
          </div>
        </div>
      </header>

      <div className="jr-layout">
        {/* LEFT */}
        <aside className="jr-aside-left">
          <div className="jr-card jr-navcard">
            {CATEGORIES.map((name) => {
              const count =
                name === '전체' ? posts.length : posts.filter((p) => p.cat === name).length
              const active = activeCat === name && view !== 'profile'
              return (
                <div
                  key={name}
                  className={`jr-cat${active ? ' jr-cat--active' : ''}`}
                  onClick={() => selectCat(name)}
                >
                  <span className="jr-cat__left">
                    <span
                      className="jr-cat__dot"
                      style={{ background: CAT_DOTS[name] ?? '#64748b' }}
                    />
                    {name}
                  </span>
                  <span className="jr-cat__count">{count}</span>
                </div>
              )
            })}
          </div>
          <div className="jr-promo">
            <div className="jr-promo__label">이번 주 저스트런</div>
            <div className="jr-promo__row">
              <div>
                <div className="jr-promo__num">1,284</div>
                <div className="jr-promo__cap">인증 러닝</div>
              </div>
              <div>
                <div className="jr-promo__num">
                  6,910<span style={{ fontSize: 13 }}>km</span>
                </div>
                <div className="jr-promo__cap">누적 거리</div>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN */}
        <main className="jr-main">
          {view === 'feed' && (
            <div>
              <div className="jr-feed-head">
                <div>
                  <h1 className="jr-feed-title">{listTitle}</h1>
                  <p className="jr-feed-sub">{listSubtitle}</p>
                </div>
                {!activeSearch && (
                  <div className="jr-sort">
                    <button
                      className={`jr-sort__tab${sort === 'latest' ? ' jr-sort__tab--active' : ''}`}
                      onClick={() => setSort('latest')}
                    >
                      최신순
                    </button>
                    <button
                      className={`jr-sort__tab${sort === 'popular' ? ' jr-sort__tab--active' : ''}`}
                      onClick={() => setSort('popular')}
                    >
                      인기순
                    </button>
                  </div>
                )}
              </div>

              {filtered.length > 0 ? (
                <div className="jr-feed-list">
                  {filtered.map((p) => {
                    const excerpt =
                      p.body.replace(/\n+/g, ' ').slice(0, 92) + (p.body.length > 92 ? '…' : '')
                    const isHot = sort !== 'popular' && scoreOf(p) >= hotThreshold && scoreOf(p) > 0
                    return (
                      <article key={p.id} className="jr-post" onClick={() => openPost(p.id)}>
                        <div className="jr-badges">
                          <span className="jr-tag">{p.cat}</span>
                          {isHot && <span className="jr-hot">🔥 인기</span>}
                        </div>
                        <h2 className="jr-post__title">{p.title}</h2>
                        <p className="jr-post__excerpt">{excerpt}</p>
                        {p.distance && (
                          <div className="jr-runmini">
                            <div>
                              <span className="jr-runmini__label">거리</span>
                              <div className="jr-runmini__val">{p.distance}</div>
                            </div>
                            <div className="jr-runmini__div" />
                            <div>
                              <span className="jr-runmini__label">페이스</span>
                              <div className="jr-runmini__val">{p.pace}</div>
                            </div>
                          </div>
                        )}
                        <div className="jr-meta">
                          <span
                            className="jr-avatar jr-avatar--xs"
                            style={{ background: colorFor(p.author) }}
                          >
                            {initialFor(p.author)}
                          </span>
                          <span className="jr-meta__author">{p.author}</span>
                          <span>·</span>
                          <span>{p.time}</span>
                          <span className="jr-meta__spacer" />
                          <span className="jr-meta__stat">♥ {p.likes}</span>
                          <span className="jr-meta__stat">💬 {p.comments.length}</span>
                          <span className="jr-meta__stat">👁 {p.views}</span>
                        </div>
                      </article>
                    )
                  })}
                </div>
              ) : (
                <div className="jr-empty">
                  <div className="jr-empty__title">검색 결과가 없어요</div>
                  <div className="jr-empty__sub">다른 키워드로 다시 찾아보세요.</div>
                </div>
              )}
            </div>
          )}

          {view === 'detail' && selected && (
            <div>
              <button className="jr-back" onClick={goFeed}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M15 5 L8 12 L15 19"
                    stroke="#7a828e"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                목록으로
              </button>
              <article className="jr-detail">
                <span className="jr-tag">{selected.cat}</span>
                <h1 className="jr-detail__title">{selected.title}</h1>
                <div className="jr-detail__head">
                  <span
                    className="jr-avatar jr-avatar--md"
                    style={{ background: colorFor(selected.author) }}
                    onClick={() => openProfile(selected.author)}
                  >
                    {initialFor(selected.author)}
                  </span>
                  <div>
                    <div
                      className="jr-detail__author"
                      onClick={() => openProfile(selected.author)}
                    >
                      {selected.author}
                    </div>
                    <div className="jr-detail__submeta">
                      {selected.time} · 조회 {selected.views}
                    </div>
                  </div>
                </div>
                {selected.distance && (
                  <div className="jr-runbig">
                    <div className="jr-runbig__item">
                      <span className="jr-runbig__label">거리</span>
                      <div className="jr-runbig__val">{selected.distance}</div>
                    </div>
                    <div className="jr-runbig__div" />
                    <div className="jr-runbig__item">
                      <span className="jr-runbig__label">페이스</span>
                      <div className="jr-runbig__val">{selected.pace}</div>
                    </div>
                    <div className="jr-runbig__div" />
                    <div className="jr-runbig__item">
                      <span className="jr-runbig__label">시간</span>
                      <div className="jr-runbig__val">{selected.duration}</div>
                    </div>
                  </div>
                )}
                <div className="jr-detail__body">{selected.body}</div>
                <div className="jr-actions">
                  <button
                    className={`jr-like${selected.liked ? ' jr-like--on' : ''}`}
                    onClick={() => toggleLike(selected.id)}
                  >
                    ♥ 좋아요 {selected.likes}
                  </button>
                  <div className="jr-cmtcount">💬 댓글 {selected.comments.length}</div>
                </div>
              </article>

              <div className="jr-comments">
                <div className="jr-comments__title">댓글 {selected.comments.length}</div>
                <div className="jr-cmtform">
                  <span className="jr-avatar jr-avatar--sm" style={{ background: '#12151a' }}>
                    런
                  </span>
                  <div className="jr-cmtform__body">
                    <textarea
                      className="jr-cmtform__ta"
                      value={commentDraft}
                      onChange={(e) => setCommentDraft(e.target.value)}
                      placeholder="따뜻한 응원 댓글을 남겨보세요"
                      rows={2}
                    />
                    <div className="jr-cmtform__actions">
                      <button
                        className="jr-cmtform__submit"
                        onClick={addComment}
                        disabled={!commentDraft.trim()}
                      >
                        등록
                      </button>
                    </div>
                  </div>
                </div>
                {selected.comments.map((c, i) => (
                  <div key={i} className="jr-cmt">
                    <span
                      className="jr-avatar jr-avatar--sm"
                      style={{ background: colorFor(c.author) }}
                    >
                      {initialFor(c.author)}
                    </span>
                    <div style={{ flex: 1 }}>
                      <div className="jr-cmt__head">
                        <span className="jr-cmt__name">{c.author}</span>
                        <span className="jr-cmt__time">{c.time}</span>
                      </div>
                      <div className="jr-cmt__body">{c.body}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view === 'write' && (
            <div className="jr-write">
              <h1 className="jr-write__title">글쓰기</h1>
              <label className="jr-label">게시판</label>
              <div className="jr-boards">
                {BOARDS.map((name) => (
                  <button
                    key={name}
                    className={`jr-board${formCat === name ? ' jr-board--active' : ''}`}
                    onClick={() => setFormCat(name)}
                  >
                    {name}
                  </button>
                ))}
              </div>
              <label className="jr-label">제목</label>
              <input
                className="jr-input"
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                placeholder="제목을 입력하세요"
              />
              <label className="jr-label">내용</label>
              <textarea
                className="jr-textarea"
                value={formBody}
                onChange={(e) => setFormBody(e.target.value)}
                placeholder="러닝 이야기를 자유롭게 들려주세요"
                rows={9}
              />
              <div className="jr-write__actions">
                <button className="jr-cancel" onClick={goFeed}>
                  취소
                </button>
                <button
                  className="jr-submit"
                  onClick={submitPost}
                  disabled={!formTitle.trim() || !formBody.trim()}
                >
                  등록하기
                </button>
              </div>
            </div>
          )}

          {view === 'profile' && profile && (
            <div>
              <button className="jr-back" onClick={goFeed}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M15 5 L8 12 L15 19"
                    stroke="#7a828e"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                목록으로
              </button>
              <div className="jr-profile">
                <div className="jr-profile__head">
                  <span
                    className="jr-avatar jr-avatar--lg"
                    style={{ background: colorFor(profile.name) }}
                  >
                    {initialFor(profile.name)}
                  </span>
                  <div style={{ flex: 1 }}>
                    <div className="jr-profile__name">{profile.name}</div>
                    <div className="jr-profile__bio">{profile.bio}</div>
                  </div>
                  <button className="jr-follow">팔로우</button>
                </div>
                <div className="jr-profile__stats">
                  <div className="jr-pstat">
                    <div className="jr-pstat__num">{profile.postCount}</div>
                    <div className="jr-pstat__cap">게시글</div>
                  </div>
                  <div className="jr-pstat">
                    <div className="jr-pstat__num">{profile.totalKm}</div>
                    <div className="jr-pstat__cap">누적 km</div>
                  </div>
                  <div className="jr-pstat">
                    <div className="jr-pstat__num">{profile.totalLikes}</div>
                    <div className="jr-pstat__cap">받은 좋아요</div>
                  </div>
                </div>
              </div>
              <h2 className="jr-section-title">작성한 글</h2>
              {profile.posts.length > 0 ? (
                <div className="jr-feed-list">
                  {profile.posts.map((p) => (
                    <article key={p.id} className="jr-mypost" onClick={() => openPost(p.id)}>
                      <div className="jr-badges">
                        <span className="jr-tag">{p.cat}</span>
                      </div>
                      <div className="jr-mypost__title">{p.title}</div>
                      <div className="jr-mypost__meta">
                        {p.time} · ♥ {p.likes} · 💬 {p.comments.length}
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="jr-empty">
                  <div className="jr-empty__sub">아직 작성한 글이 없어요.</div>
                </div>
              )}
            </div>
          )}
        </main>

        {/* RIGHT */}
        <aside className="jr-aside-right">
          <div className="jr-card jr-side--pop">
            <div className="jr-side__title">🔥 인기글</div>
            {popular.map((p, i) => (
              <div key={p.id} className="jr-pop" onClick={() => openPost(p.id)}>
                <span
                  className="jr-pop__rank"
                  style={{ color: i === 0 ? '#2563eb' : i === 1 ? '#5b86e0' : '#a9b3c2' }}
                >
                  {i + 1}
                </span>
                <div style={{ flex: 1 }}>
                  <div className="jr-pop__title">{p.title}</div>
                  <div className="jr-pop__meta">
                    ♥ {p.likes} · 💬 {p.comments.length}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="jr-card jr-side" style={{ marginTop: 14 }}>
            <div className="jr-side__title">활발한 러너</div>
            {runners.map((u) => (
              <div key={u.name} className="jr-runner" onClick={() => openProfile(u.name)}>
                <span
                  className="jr-avatar jr-avatar--sm"
                  style={{ background: colorFor(u.name) }}
                >
                  {initialFor(u.name)}
                </span>
                <div style={{ flex: 1 }}>
                  <div className="jr-runner__name">{u.name}</div>
                  <div className="jr-runner__meta">
                    {u.km}km · {u.postCount}글
                  </div>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}
