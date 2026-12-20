'use client';

export const GallerySkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {Array.from({ length: 9 }).map((_, idx) => (
      <div
        key={idx}
        className="border border-white/10 bg-white/[0.02] rounded-sm p-5 space-y-4"
      >
        <div className="w-full h-44 rounded-sm skeleton-shimmer" />
        <div className="h-3 w-20 rounded-sm skeleton-shimmer" />
        <div className="h-6 w-3/4 rounded-sm skeleton-shimmer" />
        <div className="space-y-2">
          <div className="h-3 w-full rounded-sm skeleton-shimmer" />
          <div className="h-3 w-5/6 rounded-sm skeleton-shimmer" />
        </div>
      </div>
    ))}
  </div>
);

export const ProjectDetailSkeleton = () => (
  <div className="max-w-5xl mx-auto px-6 py-24 space-y-12">
    <div className="h-4 w-28 rounded-sm skeleton-shimmer" />
    <div className="space-y-4">
      <div className="h-3 w-24 rounded-sm skeleton-shimmer" />
      <div className="h-12 w-2/3 rounded-sm skeleton-shimmer" />
    </div>
    <div className="w-full aspect-video rounded-3xl skeleton-shimmer" />
    <div className="border-t border-white/10 pt-8 flex flex-wrap gap-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="h-6 w-20 rounded-full skeleton-shimmer" />
      ))}
    </div>
    <div className="border-t border-white/10 pt-8 space-y-3">
      <div className="h-4 w-full rounded-sm skeleton-shimmer" />
      <div className="h-4 w-11/12 rounded-sm skeleton-shimmer" />
      <div className="h-4 w-4/5 rounded-sm skeleton-shimmer" />
    </div>
  </div>
);

export const BlogDetailSkeleton = () => (
  <div className="space-y-8">
    <div className="space-y-4 border-b border-white/10 pb-8">
      <div className="flex gap-2">
        <div className="h-4 w-20 rounded-sm skeleton-shimmer" />
        <div className="h-4 w-16 rounded-sm skeleton-shimmer" />
      </div>
      <div className="h-10 w-3/4 rounded-sm skeleton-shimmer" />
      <div className="w-full h-64 rounded-sm skeleton-shimmer mt-4" />
    </div>
    <div className="space-y-3">
      <div className="h-4 w-full rounded-sm skeleton-shimmer" />
      <div className="h-4 w-11/12 rounded-sm skeleton-shimmer" />
      <div className="h-4 w-5/6 rounded-sm skeleton-shimmer" />
      <div className="h-4 w-full rounded-sm skeleton-shimmer" />
      <div className="h-4 w-2/3 rounded-sm skeleton-shimmer" />
    </div>
  </div>
);
