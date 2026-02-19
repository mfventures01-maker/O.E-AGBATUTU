
import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
    title: string;
    description: string;
    canonical?: string;
    ogType?: 'website' | 'article';
    ogImage?: string;
    twitterHandle?: string;
    keywords?: string[];
    articleData?: {
        publishedTime?: string;
        modifiedTime?: string;
        author?: string;
        section?: string;
        tags?: string[];
    };
}

const SEO: React.FC<SEOProps> = ({
    title,
    description,
    canonical,
    ogType = 'website',
    ogImage = 'https://oe-agbatutu.ng/og-image.jpg', // Default OG image
    twitterHandle = '@OE_Agbatutu',
    keywords,
    articleData,
}) => {
    const siteName = 'O.E. AGBATUTU & CO';
    const fullTitle = `${title} | ${siteName}`;

    // Structured Data (JSON-LD)
    const schemaOrgJSONLD: any[] = [
        {
            "@context": "https://schema.org",
            "@type": "LegalService",
            "name": siteName,
            "image": ogImage,
            "address": {
                "@type": "PostalAddress",
                "streetAddress": "Near High Court of Delta State",
                "addressLocality": "Asaba",
                "addressRegion": "Delta State",
                "addressCountry": "Nigeria"
            },
            "url": "https://oe-agbatutu.ng",
            "telephone": "+2348060787896",
            "priceRange": "$$$"
        }
    ];

    if (ogType === 'article' && articleData) {
        schemaOrgJSONLD.push({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": title,
            "image": ogImage,
            "author": {
                "@type": "Person",
                "name": articleData.author || "O.E. Agbatutu Esq."
            },
            "publisher": {
                "@type": "Organization",
                "name": siteName,
                "logo": {
                    "@type": "ImageObject",
                    "url": "https://oe-agbatutu.ng/logo.png"
                }
            },
            "datePublished": articleData.publishedTime,
            "dateModified": articleData.modifiedTime || articleData.publishedTime,
            "description": description
        });
    }

    return (
        <Helmet>
            {/* Standard Metadata */}
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            {keywords && <meta name="keywords" content={keywords.join(', ')} />}
            {canonical && <link rel="canonical" href={canonical} />}

            {/* Open Graph */}
            <meta property="og:site_name" content={siteName} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:type" content={ogType} />
            <meta property="og:image" content={ogImage} />
            {canonical && <meta property="og:url" content={canonical} />}

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content={twitterHandle} />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={ogImage} />

            {/* Article Specific */}
            {ogType === 'article' && articleData?.publishedTime && (
                <meta property="article:published_time" content={articleData.publishedTime} />
            )}
            {ogType === 'article' && articleData?.author && (
                <meta property="article:author" content={articleData.author} />
            )}
            {ogType === 'article' && articleData?.section && (
                <meta property="article:section" content={articleData.section} />
            )}
            {ogType === 'article' && articleData?.tags && (
                articleData.tags.map(tag => (
                    <meta key={tag} property="article:tag" content={tag} />
                ))
            )}

            {/* JSON-LD Structured Data */}
            <script type="application/ld+json">
                {JSON.stringify(schemaOrgJSONLD)}
            </script>
        </Helmet>
    );
};

export default SEO;
