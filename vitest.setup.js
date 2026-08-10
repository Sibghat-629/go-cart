import '@testing-library/jest-dom'

// Mock Next.js router hooks and path helpers used in tests
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => ({ get: () => null }),
  useParams: () => ({}),
}))
