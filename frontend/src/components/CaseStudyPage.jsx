import React from 'react';
import BlogPostPage from './BlogPostPage';
import { caseStudies } from '../data/caseStudies';

// Industry case studies reuse the blog article layout under their own hub, /case-studies/.
export default function CaseStudyPage({ post, onEnquireClick }) {
  const section = {
    base: '/case-studies/',
    hubName: 'Case Studies',
    backLabel: 'Back to Case Studies',
    relatedTitle: post && post.slug ? 'Other Industry Case Studies' : 'Read the Case Studies',
    related: caseStudies.filter((c) => !post || c.slug !== post.slug),
  };
  return <BlogPostPage post={post} onEnquireClick={onEnquireClick} section={section} />;
}
