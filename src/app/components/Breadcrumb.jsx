// components/Breadcrumb.jsx
export default function Breadcrumb({ items }) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };

  return (
    <>
      <nav aria-label="breadcrumb" className="bg-gray-50 py-3 border-b">
        <div className="container mx-auto px-4">
          <ol className="flex items-center gap-2 text-sm" itemScope itemType="https://schema.org/BreadcrumbList">
            {items.map((item, index) => (
              <li 
                key={index}
                itemProp="itemListElement" 
                itemScope 
                itemType="https://schema.org/ListItem"
                className="flex items-center gap-2"
              >
                {index > 0 && <span className="text-gray-400">/</span>}
                {index === items.length - 1 ? (
                  <span className="text-gray-600" itemProp="name">{item.name}</span>
                ) : (
                  <a 
                    href={item.url} 
                    className="text-blue-600 hover:underline"
                    itemProp="item"
                  >
                    <span itemProp="name">{item.name}</span>
                  </a>
                )}
                <meta itemProp="position" content={index + 1} />
              </li>
            ))}
          </ol>
        </div>
      </nav>
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}

// استفاده:
// <Breadcrumb items={[
//   { name: "خانه", url: "/" },
//   { name: "خدمات", url: "/services" },
//   { name: "یدک‌کش", url: "/services/tow-truck" }
// ]} />
