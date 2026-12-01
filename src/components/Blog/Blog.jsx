import { useRef } from "react";
import { blog } from "../../assets";
import { useDatas } from "../../hooks/useDatas";
import SectionTitle from "../SectionTitle/SectionTitle";
import "./Blog.scss";

function PostExtra({ post }) {
  if (post.diagram) {
    return (
      <div className="post__extra post__extra--diagram">
        <img className="post__diagram" src={post.diagram} alt="" />
        <ul className="post__legend">
          {post.legend.map((l) => (
            <li key={l.label}>
              <img src={l.dot} alt="" />
              <span>{l.label}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (post.cups) {
    return (
      <ul className="post__extra post__cups">
        {post.cups.map((c) => (
          <li key={c.label}>
            <img src={c.icon} alt="" />
            <span>{c.label}</span>
          </li>
        ))}
      </ul>
    );
  }

  if (post.banner) {
    return (
      <div className="post__extra post__banner">
        <img src={post.banner} alt="" />
      </div>
    );
  }

  return null;
}

export default function Blog() {
  const trackRef = useRef(null);
  const { items: rows } = useDatas("blog_post");

  // الديكور (diagram, legend, cups) بيفضل في assets.js، ومتربط بالـ slug
  const posts = rows.map((row) => {
    const visual = blog.posts.find((p) => p.id === row.extra?.slug) ?? {};
    return {
      id: row.id,
      title: row.name,
      text: row.text,
      diagram: visual.diagram,
      legend: visual.legend,
      cups: visual.cups,
      banner: row.image_url || undefined,
    };
  });

  const scrollNext = () => {
    const el = trackRef.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + 564, behavior: "smooth" });
  };

  return (
    <section id="blog" className="blog section">
      <SectionTitle>{blog.title}</SectionTitle>

      <div className="blog__carousel">
        <div className="blog__track" ref={trackRef}>
          {posts.map((post) => (
            <article key={post.id} className="post">
              <h3 className="post__title">{post.title}</h3>
              <p className="post__text">{post.text}</p>
              <PostExtra post={post} />
              <a href="#blog" className="post__more">
                {blog.more}
              </a>
            </article>
          ))}
        </div>

        <button
          className="blog__next"
          onClick={scrollNext}
          aria-label="Next posts"
        >
          <span />
        </button>
      </div>
    </section>
  );
}
