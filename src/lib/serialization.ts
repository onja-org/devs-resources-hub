import { Timestamp } from 'firebase/firestore';

// Utility to convert Firebase Timestamp to plain object
export function serializeTimestamp(timestamp: Timestamp): string {
  return timestamp.toDate().toISOString();
}

// Utility to serialize resource data for client components
export function serializeResource(resource: any) {
  if (!resource) return null;

  return {
    ...resource,
    createdAt: resource.createdAt
      ? serializeTimestamp(resource.createdAt)
      : null,
    updatedAt: resource.updatedAt
      ? serializeTimestamp(resource.updatedAt)
      : null,
  };
}

// Utility to create resource with proper data for client
export function createClientResource(resource: any) {
  // Deep serialize all Timestamp objects to ISO strings
  const serializedResource = JSON.parse(JSON.stringify(resource));

  return {
    id: serializedResource.id,
    title: serializedResource.title,
    description: serializedResource.description,
    link: serializedResource.link,
    type: serializedResource.type,
    techStack: serializedResource.techStack || [],
    source: serializedResource.source,
    createdAt: serializedResource.createdAt || null,
    updatedAt: serializedResource.updatedAt || null,
    favorites: serializedResource.favorites || [],
    comments: serializedResource.comments || [],
    approved: serializedResource.approved !== false, // Default to true if not specified
    recommendations: serializedResource.recommendations || [],
    submittedBy: serializedResource.submittedBy,
    viewCount: serializedResource.viewCount || 0,
    helpfulCount: serializedResource.helpfulCount || 0,
    completedCount: serializedResource.completedCount || 0,
    readingTime: serializedResource.readingTime,
    brokenLinkReports: serializedResource.brokenLinkReports || [],
  };
}
