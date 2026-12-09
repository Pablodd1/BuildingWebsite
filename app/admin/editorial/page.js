'use client';

import { useState } from 'react';
import { Lock, Plus, Save, Trash2, Download, FileText, Globe, CheckCircle2 } from 'lucide-react';

const BI_CATEGORIES = [
  'Noticias',
  'Avances Building IA',
  'Tendencias de diseño',
  'Guías de producto',
  'Proyectos',
];

const BI_SEO_ROUTES = [
  '/',
  '/unidades/',
  '/unidades/building-innovation/',
  '/unidades/building-ia/',
  '/catalogo/',
  '/blog/',
  '/contacto/',
];

export default function BuildingEditorialAdminPage() {
  const [pin, setPin] = useState('');
  const [authed, setAuthed] = useState(false);
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState('blogs');
  const [blogs, setBlogs] = useState([]);
  const [seo, setSeo] = useState({});
  const [githubConnected, setGithubConnected] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState('');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    const res = await fetch('/api/admin/editorial', {
      headers: { 'x-editorial-pin': pin },
    });
    if (!res.ok) {
      setAuthError('Clave editorial incorrecta.');
      return;
    }
    const payload = await res.json();
    setBlogs(payload.blogs || []);
    setSeo(payload.seoOverrides || {});
    setGithubConnected(Boolean(payload.githubConnected));
    if (payload.blogs?.[0]) setSelectedSlug(payload.blogs[0].slug);
    setAuthed(true);
  };

  const currentBlog = blogs.find((b) => b.slug === selectedSlug) || null;

  const updateCurrentBlog = (field, value) => {
    setBlogs((prev) =>
      prev.map((b) => (b.slug === selectedSlug ? { ...b, [field]: value } : b))
    );
  };

  const addNewBlog = () => {
    const slug = `nueva-nota-${Date.now().toString(36)}`;
    const newItem = {
      id: Date.now(),
      slug,
      title: 'Nueva nota de Building Innovation',
      title_en: 'New Building Innovation Article',
      category: 'Noticias',
      category_en: 'News',
      date: new Date().toISOString().slice(0, 10),
      author: 'Building Innovation',
      relatedLine: 'laminas-marmol',
      image: '/raster/bi/bi-home-hero-showcase.webp',
      excerpt: 'Resumen de dos líneas para tarjetas y SEO.',
      excerpt_en: 'Two-line summary for cards and SEO.',
      content: '<h2>Subtítulo principal</h2><p>Escribe aquí el contenido del artículo...</p>',
      faqs: [],
    };
    setBlogs((prev) => [newItem, ...prev]);
    setSelectedSlug(slug);
  };

  const deleteCurrentBlog = () => {
    if (!currentBlog) return;
    const next = blogs.filter((b) => b.slug !== currentBlog.slug);
    setBlogs(next);
    setSelectedSlug(next[0]?.slug || '');
  };

  const saveData = async (type, data) => {
    setSaving(true);
    setNotice('');
    try {
      const res = await fetch('/api/admin/editorial', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-editorial-pin': pin,
        },
        body: JSON.stringify({ type, data }),
      });
      const out = await res.json();
      setNotice(out.message || out.error || 'Guardado.');
    } finally {
      setSaving(false);
    }
  };

  const downloadJson = (filename, obj) => {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authed) {
    return (
      <main className="min-h-screen bg-[#f4f1eb] flex items-center justify-center p-6">
        <form onSubmit={handleLogin} className="w-full max-w-md bi-card p-8 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#142d3d] text-[#d68a50] flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-heading text-xl font-extrabold text-[#17242e]">
                Panel Editorial · Building Innovation
              </h1>
              <p className="text-xs text-[#66737c]">Blog y Metadatos SEO (building-innovation.us)</p>
            </div>
          </div>
          <input
            type="password"
            required
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="Ingresa la clave editorial"
            className="w-full px-4 py-3 rounded-xl border border-[#d9dfe0] text-sm focus:outline-none focus:border-[#245b77]"
          />
          {authError && <p className="text-xs font-semibold text-red-600">{authError}</p>}
          <button
            type="submit"
            className="w-full bi-pill-btn bg-[#142d3d] hover:bg-[#245b77] text-white cursor-pointer"
          >
            Ingresar al Panel
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f4f1eb] py-10 px-4 sm:px-8">
      <div className="bi-wrap space-y-6">
        <div className="bg-[#142d3d] text-white rounded-[22px] p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="bi-eyebrow">Building Innovation · CMS Editorial</p>
            <h1 className="font-heading text-2xl font-extrabold text-white mt-1">
              Gestión de Blog y SEO
            </h1>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${githubConnected ? 'bg-[#278d62]/25 text-emerald-200' : 'bg-[#d68a50]/25 text-amber-100'}`}>
            {githubConnected ? 'Auto-publicación GitHub activa' : 'Modo Exportación / Local'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setTab('blogs')}
            className={`bi-pill-btn cursor-pointer ${
              tab === 'blogs' ? 'bg-[#142d3d] text-white' : 'bg-white border border-[#e5e7e5] text-[#17242e]'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Artículos del Blog ({blogs.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('seo')}
            className={`bi-pill-btn cursor-pointer ${
              tab === 'seo' ? 'bg-[#142d3d] text-white' : 'bg-white border border-[#e5e7e5] text-[#17242e]'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>Títulos y Meta Descripciones SEO</span>
          </button>
        </div>

        {notice && (
          <div className="bg-[#278d62]/10 border border-[#278d62]/30 text-[#142d3d] px-4 py-3 rounded-xl text-sm font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#278d62] shrink-0" />
            <span>{notice}</span>
          </div>
        )}

        {tab === 'blogs' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 bi-card p-4 space-y-3">
              <button
                type="button"
                onClick={addNewBlog}
                className="w-full bi-pill-btn bg-[#d68a50] hover:bg-[#c27941] text-white cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Nuevo Artículo</span>
              </button>
              <div className="space-y-2 max-h-[540px] overflow-y-auto">
                {blogs.map((b) => (
                  <button
                    key={b.slug}
                    type="button"
                    onClick={() => setSelectedSlug(b.slug)}
                    className={`w-full text-left p-3 rounded-xl border text-xs transition-colors cursor-pointer ${
                      selectedSlug === b.slug
                        ? 'bg-[#f4f1eb] border-[#d68a50] text-[#17242e] font-bold'
                        : 'bg-white border-[#e5e7e5] text-[#66737c] hover:bg-[#f4f1eb]/50'
                    }`}
                  >
                    <p className="line-clamp-2">{b.title}</p>
                    <span className="text-[10px] text-[#66737c]">{b.date} · {b.category}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8 bi-card p-6 space-y-4">
              {currentBlog ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="text-xs font-bold text-[#142d3d]">
                      Título (ES)
                      <input
                        value={currentBlog.title || ''}
                        onChange={(e) => updateCurrentBlog('title', e.target.value)}
                        className="mt-1 w-full px-3 py-2 rounded-lg border border-[#d9dfe0] text-sm font-normal"
                      />
                    </label>
                    <label className="text-xs font-bold text-[#142d3d]">
                      Title (EN)
                      <input
                        value={currentBlog.title_en || ''}
                        onChange={(e) => updateCurrentBlog('title_en', e.target.value)}
                        className="mt-1 w-full px-3 py-2 rounded-lg border border-[#d9dfe0] text-sm font-normal"
                      />
                    </label>
                    <label className="text-xs font-bold text-[#142d3d]">
                      Slug URL
                      <input
                        value={currentBlog.slug || ''}
                        onChange={(e) => {
                          const v = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-');
                          updateCurrentBlog('slug', v);
                          setSelectedSlug(v);
                        }}
                        className="mt-1 w-full px-3 py-2 rounded-lg border border-[#d9dfe0] text-sm font-mono font-normal"
                      />
                    </label>
                    <label className="text-xs font-bold text-[#142d3d]">
                      Categoría
                      <select
                        value={currentBlog.category || BI_CATEGORIES[0]}
                        onChange={(e) => updateCurrentBlog('category', e.target.value)}
                        className="mt-1 w-full px-3 py-2 rounded-lg border border-[#d9dfe0] text-sm bg-white font-normal"
                      >
                        {BI_CATEGORIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <label className="block text-xs font-bold text-[#142d3d]">
                    Imagen de portada (ruta o URL)
                    <input
                      value={currentBlog.image || ''}
                      onChange={(e) => updateCurrentBlog('image', e.target.value)}
                      className="mt-1 w-full px-3 py-2 rounded-lg border border-[#d9dfe0] text-sm font-normal"
                    />
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block text-xs font-bold text-[#142d3d]">
                      Resumen / Meta Descripción (ES)
                      <textarea
                        rows={2}
                        value={currentBlog.excerpt || ''}
                        onChange={(e) => updateCurrentBlog('excerpt', e.target.value)}
                        className="mt-1 w-full px-3 py-2 rounded-lg border border-[#d9dfe0] text-sm font-normal"
                      />
                    </label>
                    <label className="block text-xs font-bold text-[#142d3d]">
                      Excerpt / Meta Description (EN)
                      <textarea
                        rows={2}
                        value={currentBlog.excerpt_en || ''}
                        onChange={(e) => updateCurrentBlog('excerpt_en', e.target.value)}
                        className="mt-1 w-full px-3 py-2 rounded-lg border border-[#d9dfe0] text-sm font-normal"
                      />
                    </label>
                  </div>
                  <label className="block text-xs font-bold text-[#142d3d]">
                    Contenido HTML (con H2/H3/párrafos)
                    <textarea
                      rows={9}
                      value={currentBlog.content || ''}
                      onChange={(e) => updateCurrentBlog('content', e.target.value)}
                      className="mt-1 w-full px-3 py-2 rounded-lg border border-[#d9dfe0] text-xs font-mono font-normal"
                    />
                  </label>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={deleteCurrentBlog}
                      className="px-4 py-2 rounded-full border border-red-200 text-red-600 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Eliminar</span>
                    </button>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => downloadJson('blogs_es.json', blogs)}
                        className="px-4 py-2 rounded-full border border-[#142d3d]/20 text-[#142d3d] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>Descargar JSON</span>
                      </button>
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => saveData('blogs', blogs)}
                        className="bi-pill-btn bg-[#142d3d] hover:bg-[#245b77] text-white cursor-pointer disabled:opacity-60"
                      >
                        <Save className="w-4 h-4" />
                        <span>{saving ? 'Publicando...' : 'Publicar Cambios'}</span>
                      </button>
                    </div>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        ) : (
          <div className="bi-card p-6 space-y-5">
            {BI_SEO_ROUTES.map((routeKey) => {
              const entry = seo[routeKey] || { title_es: '', title_en: '', description_es: '', description_en: '' };
              const setField = (f, val) =>
                setSeo((prev) => ({ ...prev, [routeKey]: { ...entry, [f]: val } }));
              return (
                <div key={routeKey} className="p-4 rounded-xl bg-[#f4f1eb]/70 border border-[#e5e7e5] space-y-3">
                  <p className="font-mono text-xs font-bold text-[#142d3d]">Ruta: {routeKey}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      placeholder="Título SEO (Español)"
                      value={entry.title_es || ''}
                      onChange={(e) => setField('title_es', e.target.value)}
                      className="px-3 py-2 rounded-lg border border-[#d9dfe0] bg-white text-sm"
                    />
                    <input
                      placeholder="SEO Title (English)"
                      value={entry.title_en || ''}
                      onChange={(e) => setField('title_en', e.target.value)}
                      className="px-3 py-2 rounded-lg border border-[#d9dfe0] bg-white text-sm"
                    />
                    <textarea
                      rows={2}
                      placeholder="Meta descripción (Español)"
                      value={entry.description_es || ''}
                      onChange={(e) => setField('description_es', e.target.value)}
                      className="px-3 py-2 rounded-lg border border-[#d9dfe0] bg-white text-xs"
                    />
                    <textarea
                      rows={2}
                      placeholder="Meta Description (English)"
                      value={entry.description_en || ''}
                      onChange={(e) => setField('description_en', e.target.value)}
                      className="px-3 py-2 rounded-lg border border-[#d9dfe0] bg-white text-xs"
                    />
                  </div>
                </div>
              );
            })}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => downloadJson('seo_overrides.json', seo)}
                className="px-4 py-2 rounded-full border border-[#142d3d]/20 text-[#142d3d] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Descargar JSON</span>
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => saveData('seo', seo)}
                className="bi-pill-btn bg-[#142d3d] hover:bg-[#245b77] text-white cursor-pointer disabled:opacity-60"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? 'Guardando...' : 'Guardar SEO'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
