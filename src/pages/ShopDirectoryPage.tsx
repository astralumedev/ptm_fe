import { useState, useEffect, useMemo } from 'react';
import { StoreVisual } from '@/app/components/StoreVisual';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaSearch,
  FaTimes,
  FaMapMarkerAlt,
  FaClock,
  FaPhoneAlt,
  FaArrowRight,
  FaThLarge,
  FaList,
  FaSlidersH,
  FaStore,
  FaCheckCircle,
} from 'react-icons/fa';
import NavigationBar from '../app/components/NavigationBar';
import PageHeader, { BreadcrumbItem } from '../app/components/PageHeader';
import Footer from '../app/components/Footer';
import api from '../services/api';
import { Store } from '../data/models/Store';
import { useBlock } from '../content/block';
import { useCategories, type Sector } from '../content/blocks/categories';
import {
  directoryPageBlock,
  inCategory,
  storeSectors,
  floorsOf,
  floorKey,
  compareFloors,
  isPublished,
  fillParts,
} from '../content/blocks/directory';

export default function ShopDirectoryPage() {
  const [searchParams] = useSearchParams();
  const t = useBlock(directoryPageBlock);
  const { visible: categories, find } = useCategories();
  const [allStores, setAllStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSector, setSelectedSector] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedFloor, setSelectedFloor] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'name-asc' | 'name-desc' | 'floor'>('featured');
  // Phones start with the compact list: thirty big cards is a lot of scrolling.
  const [viewMode, setViewMode] = useState<'grid' | 'list'>(() => (typeof window !== 'undefined' && window.innerWidth < 768 ? 'list' : 'grid'));

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      const found = find(categoryParam.toLowerCase());
      if (found) {
        setSelectedCategory(found.slug);
        setSelectedSector(found.sector);
      }
    }

    const sectorParam = searchParams.get('sector');
    if (sectorParam) {
      setSelectedSector(sectorParam.toLowerCase());
    }

    const floorParam = searchParams.get('floor');
    if (floorParam) setSelectedFloor(floorKey(floorParam));

    const searchParam = searchParams.get('search');
    if (searchParam) setSearchQuery(searchParam);
  }, [searchParams, find]);

  useEffect(() => {
    const fetchStores = async () => {
      try {
        setLoading(true);
        const response = await api.getStores({
          fields: '*,logo.data.full_url,cover.data.full_url,store_gallery.directus_files_id.*',
        });
        setAllStores((response.data || []).filter(isPublished));
      } catch (err) {
        console.error('Error fetching directory stores:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStores();
  }, []);

  const handleSectorChange = (sectorId: string) => {
    setSelectedSector(sectorId);
    if (selectedCategory !== 'all') {
      const cat = find(selectedCategory);
      if (cat && cat.sector !== sectorId && sectorId !== 'all') {
        setSelectedCategory('all');
      }
    }
  };

  const filteredStores = useMemo(() => {
    let result = [...allStores];

    // 1. Sector filter
    if (selectedSector !== 'all') {
      result = result.filter((s) => storeSectors(s, find).includes(selectedSector as never));
    }

    // 2. Category filter
    if (selectedCategory !== 'all') {
      const targetCat = find(selectedCategory);
      if (targetCat) {
        result = result.filter((s) => inCategory(s, targetCat, find));
      }
    }

    // 3. Floor filter
    if (selectedFloor !== 'all') {
      result = result.filter((s) => floorKey(s.floor) === selectedFloor);
    }

    // 4. Search keyword
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((s) => {
        const nameMatch = s.name.toLowerCase().includes(q);
        const subtitleMatch = s.subtitle?.toLowerCase().includes(q);
        const descMatch = s.store_description?.toLowerCase().includes(q);
        const categoryMatch = s.category?.toLowerCase().includes(q);
        const floorMatch = s.floor?.toLowerCase().includes(q);
        const tagsMatch = s.tags?.some((t) => t.toLowerCase().includes(q));
        return nameMatch || subtitleMatch || descMatch || categoryMatch || floorMatch || tagsMatch;
      });
    }

    result.sort((a, b) => {
      if (sortBy === 'featured') {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
      if (sortBy === 'floor') return compareFloors(a.floor, b.floor);
      return 0;
    });

    return result;
  }, [allStores, selectedSector, selectedCategory, selectedFloor, searchQuery, sortBy, find]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedSector('all');
    setSelectedCategory('all');
    setSelectedFloor('all');
    setSortBy('featured');
  };

  const breadcrumbs: BreadcrumbItem[] = [
    { label: t.breadcrumbParent, href: t.breadcrumbParentUrl },
    { label: t.breadcrumb },
  ];

  const hasActiveFilters = searchQuery !== '' || selectedSector !== 'all' || selectedCategory !== 'all' || selectedFloor !== 'all';

  const sectorPills: { id: 'all' | Sector; label: string }[] = [
    { id: 'all', label: t.allSectorsLabel },
    { id: 'retail', label: t.retailLabel },
    { id: 'dine', label: t.dineLabel },
    { id: 'entertain', label: t.entertainLabel },
    { id: 'service', label: t.serviceLabel },
  ];

  // Categories from the CMS that have at least one store (the selected one always stays listed).
  const visibleCategoryOptions = useMemo(() => {
    const options = categories
      .filter((c) => selectedSector === 'all' || c.sector === selectedSector)
      .filter((c) => c.slug === selectedCategory || allStores.some((s) => inCategory(s, c, find)))
      .map((c) => ({ id: c.slug, name: c.name }));
    return [{ id: 'all', name: t.allCategoriesLabel }, ...options];
  }, [categories, selectedSector, selectedCategory, allStores, find, t.allCategoriesLabel]);

  // Floors that stores are actually on, in building order.
  const floorOptions = useMemo(() => {
    const floors = floorsOf(allStores).map((f) => ({ id: floorKey(f), name: f }));
    if (selectedFloor !== 'all' && !floors.some((f) => f.id === selectedFloor)) {
      floors.push({ id: selectedFloor, name: selectedFloor.replace(/-/g, ' ') });
    }
    return [{ id: 'all', name: t.allFloorsLabel }, ...floors];
  }, [allStores, selectedFloor, t.allFloorsLabel]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1A1715] flex flex-col" style={{ fontFamily: "'Plus Jakarta Sans', 'Montserrat', sans-serif" }}>
      {/* Navigation */}
      <NavigationBar />

      {/* Header */}
      <PageHeader
        title={t.title}
        subtitle={t.subtitle}
        badge={t.badge}
        breadcrumbs={breadcrumbs}
      />

      {/* Main Directory Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-16 space-y-6 md:space-y-8">

        {/* Toolbar with Sector Pills, Search, Category, Floor & Sort */}
        <div className="bg-white rounded-md border border-[#1A1715]/12 p-4 sm:p-6 space-y-4">
          {/* Sector Switcher Pills */}
          <div className="m-chips flex items-center gap-2 overflow-x-auto pb-3 scrollbar-none border-b border-[#1A1715]/10">
            {sectorPills.map((pill) => {
              const isSelected = selectedSector === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => handleSectorChange(pill.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#801424] text-[#FAF7F2]'
                      : 'bg-[#F1EBE1]/70 text-[#3D3833] hover:bg-[#F1EBE1] border border-[#1A1715]/10'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          {/* Main Filter Inputs */}
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-2.5 sm:gap-4">
            {/* Search Input */}
            <div className="col-span-2 lg:col-span-5 relative">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5C554E] w-4 h-4" />
              <input
                type="search"
                enterKeyHint="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full pl-10 pr-11 py-2.5 text-sm bg-[#FAF7F2] border border-[#1A1715]/15 rounded-md focus:outline-none focus:ring-2 focus:ring-[#801424]/20 focus:border-[#801424] transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-1 top-1/2 -translate-y-1/2 text-[#5C554E] hover:text-[#1A1715] w-10 h-10 flex items-center justify-center cursor-pointer"
                  aria-label="Clear search"
                >
                  <FaTimes className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Category Dropdown */}
            <div className="col-span-2 lg:col-span-3">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full py-2.5 px-3 text-sm bg-[#FAF7F2] border border-[#1A1715]/15 rounded-md focus:outline-none focus:ring-2 focus:ring-[#801424]/20 focus:border-[#801424] text-[#1A1715] font-medium cursor-pointer"
              >
                {visibleCategoryOptions.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Floor Dropdown */}
            <div className="col-span-1 lg:col-span-2">
              <select
                value={selectedFloor}
                onChange={(e) => setSelectedFloor(e.target.value)}
                className="w-full py-2.5 px-3 text-sm bg-[#FAF7F2] border border-[#1A1715]/15 rounded-md focus:outline-none focus:ring-2 focus:ring-[#801424]/20 focus:border-[#801424] text-[#1A1715] font-medium cursor-pointer"
              >
                {floorOptions.map((floor) => (
                  <option key={floor.id} value={floor.id}>
                    {floor.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Dropdown */}
            <div className="col-span-1 lg:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full py-2.5 px-3 text-sm bg-[#FAF7F2] border border-[#1A1715]/15 rounded-md focus:outline-none focus:ring-2 focus:ring-[#801424]/20 focus:border-[#801424] text-[#1A1715] font-medium cursor-pointer"
              >
                <option value="featured">{t.sortFeatured}</option>
                <option value="name-asc">{t.sortNameAsc}</option>
                <option value="name-desc">{t.sortNameDesc}</option>
                <option value="floor">{t.sortFloor}</option>
              </select>
            </div>
          </div>

          {/* Filter Pills and View Mode Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#1A1715]/10 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[#5C554E] font-medium flex items-center gap-1">
                <FaSlidersH className="w-3 h-3 text-[#5C554E]" />
                {t.activeFiltersLabel}
              </span>

              {selectedSector !== 'all' && (
                <span className="inline-flex items-center gap-1 pl-2.5 pr-1 py-0.5 rounded-md bg-[#F1EBE1] text-[#801424] font-semibold border border-[#801424]/25">
                  <span>Sector: {sectorPills.find((p) => p.id === selectedSector)?.label}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedSector('all')}
                    aria-label="Remove sector filter"
                    className="w-7 h-7 flex items-center justify-center rounded-sm hover:bg-[#801424]/10 text-[#801424] cursor-pointer"
                  >
                    <FaTimes className="w-2.5 h-2.5" />
                  </button>
                </span>
              )}

              {searchQuery && (
                <span className="inline-flex items-center gap-1 pl-2.5 pr-1 py-0.5 rounded-md bg-[#F1EBE1] text-[#801424] font-semibold border border-[#801424]/25">
                  <span>Search: &ldquo;{searchQuery}&rdquo;</span>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search filter"
                    className="w-7 h-7 flex items-center justify-center rounded-sm hover:bg-[#801424]/10 text-[#801424] cursor-pointer"
                  >
                    <FaTimes className="w-2.5 h-2.5" />
                  </button>
                </span>
              )}

              {selectedCategory !== 'all' && (
                <span className="inline-flex items-center gap-1 pl-2.5 pr-1 py-0.5 rounded-md bg-[#F1EBE1] text-[#801424] font-semibold border border-[#801424]/25">
                  <span>Category: {find(selectedCategory)?.name || selectedCategory}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('all')}
                    aria-label="Remove category filter"
                    className="w-7 h-7 flex items-center justify-center rounded-sm hover:bg-[#801424]/10 text-[#801424] cursor-pointer"
                  >
                    <FaTimes className="w-2.5 h-2.5" />
                  </button>
                </span>
              )}

              {selectedFloor !== 'all' && (
                <span className="inline-flex items-center gap-1 pl-2.5 pr-1 py-0.5 rounded-md bg-[#F1EBE1] text-[#801424] font-semibold border border-[#801424]/25">
                  <span>Floor: {floorOptions.find((f) => f.id === selectedFloor)?.name}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedFloor('all')}
                    aria-label="Remove floor filter"
                    className="w-7 h-7 flex items-center justify-center rounded-sm hover:bg-[#801424]/10 text-[#801424] cursor-pointer"
                  >
                    <FaTimes className="w-2.5 h-2.5" />
                  </button>
                </span>
              )}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="text-[#801424] hover:underline font-bold px-2 py-1.5 cursor-pointer"
                >
                  {t.clearAllLabel}
                </button>
              )}

              {!hasActiveFilters && (
                <span className="text-[#5C554E] italic">{t.noFiltersText}</span>
              )}
            </div>

            <div className="flex items-center gap-4">
              <span className="text-[#5C554E] font-semibold text-xs">
                {fillParts(t.showingText, {
                  shown: <strong key="shown" className="text-[#801424]">{filteredStores.length}</strong>,
                  total: allStores.length,
                })}
              </span>
              <div className="flex items-center space-x-1 bg-[#F1EBE1] p-1 rounded-md border border-[#1A1715]/10">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  aria-pressed={viewMode === 'grid'}
                  className={`w-9 h-9 sm:w-8 sm:h-8 flex items-center justify-center rounded-sm transition-colors cursor-pointer ${
                    viewMode === 'grid' ? 'bg-white text-[#801424] shadow-xs' : 'text-[#5C554E] hover:text-[#1A1715]'
                  }`}
                  title="Grid View"
                >
                  <FaThLarge className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  aria-pressed={viewMode === 'list'}
                  className={`w-9 h-9 sm:w-8 sm:h-8 flex items-center justify-center rounded-sm transition-colors cursor-pointer ${
                    viewMode === 'list' ? 'bg-white text-[#801424] shadow-xs' : 'text-[#5C554E] hover:text-[#1A1715]'
                  }`}
                  title="List View"
                >
                  <FaList className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Directory Store Cards */}
        {loading ? (
          <div className="py-20 flex flex-col justify-center items-center space-y-4">
            <div className="w-10 h-10 border-4 border-[#801424] border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-[#5C554E]">{t.loadingText}</p>
          </div>
        ) : filteredStores.length === 0 ? (
          <div className="bg-white rounded-md border border-[#1A1715]/12 p-12 text-center space-y-4 max-w-md mx-auto">
            <div className="w-14 h-14 bg-[#F1EBE1] text-[#801424] rounded-md flex items-center justify-center mx-auto text-2xl">
              <FaStore />
            </div>
            <h3 className="text-xl font-normal text-[#1A1715]" style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}>
              {t.emptyTitle}
            </h3>
            <p className="text-sm text-[#5C554E] leading-relaxed">
              {t.emptyText}
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="btn-primary text-xs"
            >
              {t.emptyButton}
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStores.map((store, index) => (
              <motion.div
                key={store.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.2), ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <div className="group relative bg-white rounded-md border border-[#1A1715]/12 hover:border-[#801424]/40 transition-colors overflow-hidden flex flex-col justify-between h-full">
                  {/* Cover Header (clean photography without badge soup) */}
                  <div className="relative h-48 w-full overflow-hidden bg-[#E6DDD0]">
                    <StoreVisual
                      src={store.cover?.data?.full_url}
                      alt={store.name}
                      category={store.categorySlug || store.category}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.12em] text-[#5C554E] font-medium flex flex-wrap items-center gap-x-2 mb-2.5">
                        <span className="text-[#801424] font-semibold">{store.floor || t.fallbackFloor}</span>
                        <span aria-hidden="true">·</span>
                        <span>{store.category || store.type?.toUpperCase()}</span>
                        {store.featured && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#A6844E] font-semibold inline-flex items-center gap-1">
                              <FaCheckCircle className="w-2.5 h-2.5" />
                              {t.featuredBadge}
                            </span>
                          </>
                        )}
                      </div>

                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-11 h-11 rounded-md overflow-hidden border border-[#1A1715]/12 bg-white flex-shrink-0">
                          <StoreVisual
                            variant="logo"
                            src={store.logo?.data?.full_url}
                            alt={`${store.name} logo`}
                            category={store.categorySlug || store.category}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3
                            className="text-lg font-normal text-[#1A1715] group-hover:text-[#801424] transition-colors leading-snug"
                            style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
                          >
                            <Link
                              to={`/shops/details/${store.slug}`}
                              className="after:absolute after:inset-0 focus:outline-none !no-underline"
                            >
                              {store.name}
                            </Link>
                          </h3>
                          {store.unitNumber && (
                            <p className="text-[11px] text-[#5C554E] font-medium">Unit {store.unitNumber}</p>
                          )}
                        </div>
                      </div>

                      {store.subtitle && (
                        <p className="text-xs text-[#5C554E] line-clamp-2 leading-relaxed mt-1">{store.subtitle}</p>
                      )}
                    </div>

                    {/* Card Footer */}
                    <div className="pt-3 border-t border-[#1A1715]/10 flex items-center justify-between text-xs">
                      {store.operation_hours ? (
                        <div className="flex items-center text-[11px] text-[#5C554E] gap-1.5">
                          <FaClock className="w-3 h-3 text-[#801424]" />
                          <span>{store.operation_hours.split(';')[0]}</span>
                        </div>
                      ) : (
                        <div className="flex items-center text-[11px] text-[#5C554E] gap-1.5">
                          <FaMapMarkerAlt className="w-3 h-3 text-[#801424]" />
                          <span>{t.fallbackLocation}</span>
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        {store.contact_number && (
                          <a
                            href={`tel:${store.contact_number}`}
                            className="relative z-10 w-10 h-10 -my-2 flex items-center justify-center rounded-md text-[#5C554E] hover:text-[#801424] hover:bg-[#F1EBE1] transition-colors"
                            aria-label={`Call ${store.name}`}
                            title={`Call ${store.name}`}
                          >
                            <FaPhoneAlt className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#801424]">
                          <span>{t.exploreLabel}</span>
                          <FaArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-md border border-[#1A1715]/12 overflow-hidden divide-y divide-[#1A1715]/10">
            {filteredStores.map((store) => (
              <div
                key={store.id}
                className="relative p-4 sm:p-5 hover:bg-[#FAF7F2] transition-colors flex items-center justify-between gap-3 sm:gap-4 group"
              >
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <div className="w-12 h-12 rounded-md overflow-hidden border border-[#1A1715]/12 bg-white flex-shrink-0">
                    <StoreVisual
                      variant="logo"
                      src={store.logo?.data?.full_url}
                      alt={`${store.name} logo`}
                      category={store.categorySlug || store.category}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <Link
                        to={`/shops/details/${store.slug}`}
                        className="after:absolute after:inset-0 text-base font-normal text-[#1A1715] group-hover:text-[#801424] transition-colors !no-underline"
                        style={{ fontFamily: "'Arizona Flare', 'Times New Roman', serif" }}
                      >
                        {store.name}
                      </Link>
                      {store.featured && (
                        <span className="hidden sm:inline text-[10px] font-semibold uppercase tracking-wider text-[#A6844E]">
                          · {t.featuredBadge}
                        </span>
                      )}
                      <span className="hidden sm:inline text-[10px] font-semibold uppercase tracking-wider text-[#801424] bg-[#F1EBE1] px-2 py-0.5 rounded-sm">
                        {store.category || store.type}
                      </span>
                    </div>
                    <p className="sm:hidden text-[11px] font-semibold uppercase tracking-wider text-[#801424] truncate">
                      {store.category || store.type}
                    </p>
                    {store.subtitle && (
                      <p className="hidden sm:block text-xs text-[#5C554E] line-clamp-1">{store.subtitle}</p>
                    )}
                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#5C554E] pt-0.5">
                      <span className="flex items-center gap-1 font-medium text-[#1A1715]">
                        <FaMapMarkerAlt className="w-2.5 h-2.5 text-[#801424]" />
                        {store.floor} {store.unitNumber ? `(${store.unitNumber})` : ''}
                      </span>
                      {store.operation_hours && (
                        <span className="hidden sm:flex items-center gap-1">
                          <FaClock className="w-2.5 h-2.5 text-[#5C554E]" />
                          {store.operation_hours.split(';')[0]}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 flex-shrink-0">
                  {store.contact_number && (
                    <a
                      href={`tel:${store.contact_number}`}
                      className="relative z-10 inline-flex w-10 h-10 items-center justify-center text-[#5C554E] hover:text-[#801424] hover:bg-[#F1EBE1] rounded-md transition-colors"
                      aria-label={`Call ${store.name}`}
                      title={`Call ${store.name}`}
                    >
                      <FaPhoneAlt className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <span className="hidden sm:inline-flex">
                    <span className="btn-primary-sm">
                      <span>{t.detailsLabel}</span>
                      <FaArrowRight className="w-2.5 h-2.5" />
                    </span>
                  </span>
                  <FaArrowRight className="sm:hidden w-3.5 h-3.5 text-[#5C554E]" aria-hidden />
                </div>
              </div>
            ))}
          </div>
        )}

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
