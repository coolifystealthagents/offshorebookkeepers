import { BlogBanner } from '../blog-banners';
export default function Planning() {
  return <section className="editorial-planning" aria-label="Planning your next steps">
    <BlogBanner position="top" />
    <BlogBanner position="middle" />
    <BlogBanner position="bottom" />
  </section>;
}
