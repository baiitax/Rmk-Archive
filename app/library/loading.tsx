import React from "react";
import { DocumentLibrarySkeleton } from "@/components/loading/ArchiveSkeletons";

export default function LibraryLoading() {
  return (
    <div className="max-w-archive mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <DocumentLibrarySkeleton />
    </div>
  );
}
