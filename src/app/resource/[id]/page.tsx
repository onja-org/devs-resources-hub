import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDocument } from '@/lib/firestore';
import { Resource } from '@/types/resource';
import { createClientResource, serializeResource } from '@/lib/serialization';
import ResourceCard from '@/components/ResourceCard';
import Header from '@/components/Header';
import { InstallPrompt } from '@/components/InstallPrompt';

interface PageProps {
  params: Promise<{ id: string }>;
}

async function getResource(id: string): Promise<Resource | null> {
  try {
    const resource = await getDocument('resources', id);
    if (!resource) return null;

    // Convert to proper client-safe Resource object
    const clientResource = createClientResource(resource);

    // Double-serialize to ensure no Timestamp objects remain
    return JSON.parse(JSON.stringify(clientResource));
  } catch (error) {
    console.error('Error fetching resource:', error);
    return null;
  }
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;

  try {
    const resource = await getResource(id);

    if (!resource) {
      return {
        title: 'Resource Not Found',
        description: 'The requested resource could not be found.',
      };
    }

    const title = `${resource.title} | Dev Resources Hub`;
    const description = resource.description;
    const url = `https://resources.onja.dev/resource/${id}`;

    // Always try to use dynamic image first, fallback to default
    const dynamicImageUrl = `${process.env.NEXT_PUBLIC_SITE_URL || 'https://resources.onja.dev'}/api/og/resource/${id}`;
    const defaultImageUrl = `${process.env.NEXT_PUBLIC_SITE_URL || 'https://resources.onja.dev'}/api/og/default`;

    return {
      title,
      description,
      keywords: [
        ...(resource.techStack || []),
        resource.type,
        resource.source,
        'programming tutorial',
        'developer resource',
        'coding guide',
        'web development',
      ],
      authors: [{ name: 'Onja', url: 'https://onja.org' }],
      openGraph: {
        type: 'article',
        title,
        description,
        url,
        siteName: 'Dev Resources Hub',
        images: [
          {
            url: dynamicImageUrl,
            width: 1200,
            height: 630,
            alt: resource.title,
          },
          {
            url: defaultImageUrl,
            width: 1200,
            height: 630,
            alt: 'Dev Resources Hub',
          },
        ],
        tags: resource.techStack || [],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [dynamicImageUrl, defaultImageUrl],
        creator: '@onja_org',
      },
      alternates: {
        canonical: url,
      },
    };
  } catch (error) {
    console.error('Error generating metadata:', error);
    return {
      title: 'Dev Resources Hub',
      description:
        'Discover curated programming tutorials and developer resources.',
    };
  }
}

export default async function ResourcePage({ params }: PageProps) {
  const { id } = await params;
  const resource = await getResource(id);

  if (!resource) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: serializedResource.title,
    description: serializedResource.description,
    author: {
      '@type': 'Organization',
      name: 'Onja',
      url: 'https://onja.org',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Dev Resources Hub',
      url: 'https://resources.onja.dev',
    },
    datePublished: serializedResource.createdAt || new Date().toISOString(),
    dateModified: new Date().toISOString(), // Use current date as modified date since updatedAt field might not exist
    mainEntityOfPage: `https://resources.onja.dev/resource/${id}`,
    url: serializedResource.link,
    about:
      serializedResource.techStack?.map((tech: string) => ({
        '@type': 'Thing',
        name: tech,
      })) || [],
    learningResourceType: serializedResource.type.toLowerCase(),
    audience: {
      '@type': 'EducationalAudience',
      educationalRole: 'student',
    },
    inLanguage: 'en',
    isAccessibleForFree: true,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-900">
        <Header />
        <InstallPrompt />
        <div className="flex-1">
          <main className="container mx-auto px-4 py-8">
            <div className="mb-8">
              <nav className="mb-4 text-sm text-gray-500 dark:text-gray-400">
                <a
                  href="/"
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  ← Back to Resources
                </a>
              </nav>
              <div className="mb-4 flex items-center gap-4">
                <span className="rounded-full bg-gradient-to-r from-blue-500 to-blue-600 px-3 py-1 text-sm font-semibold text-white shadow-md">
                  {serializedResource.type}
                </span>
                {serializedResource.source && (
                  <div className="flex items-center gap-2">
                    <svg
                      className="h-4 w-4 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                      />
                    </svg>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {serializedResource.source}
                    </span>
                  </div>
                )}
              </div>

              {serializedResource.techStack &&
                serializedResource.techStack.length > 0 && (
                  <div className="mb-6 flex flex-wrap gap-2">
                    {serializedResource.techStack.map(
                      (tech: string, index: number) => (
                        <span
                          key={index}
                          className="rounded-full bg-gradient-to-r from-gray-100 to-gray-200 px-3 py-1 text-sm font-medium text-gray-700 shadow-sm dark:from-gray-700 dark:to-gray-600 dark:text-gray-200"
                        >
                          {tech}
                        </span>
                      )
                    )}
                  </div>
                )}
            </div>

            <div className="max-w-4xl">
              <ResourceCard resource={serializedResource} />
            </div>

            <div className="mt-8 text-center">
              <a
                href={serializedResource.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 font-semibold text-white shadow-lg transition-all hover:from-blue-700 hover:to-purple-700 hover:shadow-xl"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
                Open Resource
              </a>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
