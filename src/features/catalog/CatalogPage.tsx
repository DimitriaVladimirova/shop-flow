import { useProducts } from './useProducts';
import { useGroups } from './useGroups';
import { ProductCard } from './ProductCard';
import { ProductCardSkeleton } from './ProductCardSkeleton';
import { EmptyState } from '../../shared/ui/EmptyState';
import { Button } from '../../shared/ui/Button';
import { Pagination } from '../../shared/ui/Pagination';
import { findGroup } from './findGroup';
import { CategoryNav } from './CategoryNav';
import { useSearchParams } from 'react-router';
import { Select } from '../../shared/ui/Select';
import { useDebouncedValue } from '../../shared/lib/useDebouncedValue';
import { Input } from '../../shared/ui/Input';
import { useCartStore } from '../cart/cartStore';

const PAGE_SIZE = 8;
const GRID_CLASSES = 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4';

type CatalogPageProps = {
  groupSlug?: string;
};

export function CatalogPage({ groupSlug }: CatalogPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;
  const sort = searchParams.get('sort') ?? '';
  const q = searchParams.get('q') ?? '';
  const debouncedQ = useDebouncedValue(q, 300);
  const addItem = useCartStore((state) => state.addItem);
  const groups = useGroups();
  const products = useProducts(
    {
      group: groupSlug,
      q: debouncedQ || undefined,
      sort: sort || undefined,
      page,
      pageSize: PAGE_SIZE,
    },
    { enabled: !groupSlug || groups.isSuccess },
  );

  function handlePageChange(newPage: number) {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      next.set('page', String(newPage));
      return next;
    });
  }

  function setFilter(key: string, value: string, options?: { replace: boolean }) {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      if (value) {
        next.set(key, value);
      } else {
        next.delete(key);
      }
      next.delete('page');
      return next;
    }, options);
  }

  function renderContent() {
    if (products.isPending) {
      return (
        <>
          <p role="status" className="sr-only">
            Loading products...
          </p>
          <div className={GRID_CLASSES}>
            {Array.from({ length: PAGE_SIZE }, (_, index) => (
              <ProductCardSkeleton key={index} />
            ))}
          </div>
        </>
      );
    }

    if (products.isError) {
      return (
        <div role="alert">
          <EmptyState
            title="We couldn’t load the products"
            description="Please check your connection and try again."
            action={<Button onClick={() => products.refetch()}>Retry</Button>}
          />
        </div>
      );
    }

    if (products.data.items.length === 0) {
      if (debouncedQ) {
        return (
          <EmptyState
            title={`No products match ${debouncedQ}`}
            description="Try a different word, or check spelling."
            action={
              <Button variant="outline" onClick={() => setFilter('q', '')}>
                Clear search
              </Button>
            }
          />
        );
      }
      return (
        <EmptyState
          title="No products yet"
          description="New products are on their way. Please check back soon."
        />
      );
    }

    const totalPages = Math.ceil(products.data.total / PAGE_SIZE);

    return (
      <>
        <div className={`${GRID_CLASSES} ${products.isPlaceholderData ? 'opacity-60' : ''}`}>
          {products.data.items.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              groupName={findGroup(groups.data, product.groupIds)?.name}
              onAddToCart={() => addItem(product, 1)}
            />
          ))}
        </div>
        <div className="mt-10">
          <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
        </div>
      </>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8 flex flex-col gap-6">
        <CategoryNav />
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <Select
            label="Sort by"
            value={sort}
            onChange={(event) => setFilter('sort', event.target.value)}
            className="md:w-56"
          >
            <option value="">Recommended</option>
            <option value="price_asc">Price: low to high</option>
            <option value="price_desc">Price: high to low</option>
            <option value="name">Name: A to Z</option>
          </Select>
          <Input
            label="Search"
            type="search"
            placeholder="Search products..."
            value={q}
            onChange={(event) => setFilter('q', event.target.value, { replace: q !== '' })}
            className="md:w-80"
          />
        </div>
      </div>
      {renderContent()}
    </section>
  );
}
