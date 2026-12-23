import React, { useState, useEffect } from "react";

const defaultResources = [
  {
    id: 1,
    title: "Women Legal Rights",
    category: "Women's Rights",
    description: "Learn about legal protections and rights available to women."
  },
  {
    id: 2,
    title: "Workplace Safety",
    category: "Women's Rights",
    description: "Understand protections against workplace harassment."
  },
  {
    id: 3,
    title: "Women Welfare Schemes",
    category: "Scheme",
    description: "Explore government welfare schemes for women."
  },
  {
    id: 4,
    title: "Skill Development",
    category: "Scheme",
    description: "Learn about skill development opportunities."
  },
  {
    id: 5,
    title: "Women Helpline",
    category: "Helpline",
    description: "Find official information about emergency assistance."
  },
  {
    id: 6,
    title: "Police Assistance",
    category: "Helpline",
    description: "Find information about police support services."
  },
  {
    id: 7,
    title: "Women Support Centre",
    category: "Organization",
    description: "Information about organizations supporting women."
  },
  {
    id: 8,
    title: "Legal Aid Centre",
    category: "Organization",
    description: "Find organizations providing legal assistance."
  }
];

function Resources() {
  const [resources, setResources] = useState(defaultResources);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const loadResources = () => {
      try {
        const saved = JSON.parse(
          localStorage.getItem("resources") || "[]"
        );

        setResources([
          ...defaultResources,
          ...(Array.isArray(saved) ? saved : [])
        ]);
      } catch (error) {
        console.error("Loading error:", error);
        setResources(defaultResources);
      }
    };

    loadResources();

    window.addEventListener("resourcesUpdated", loadResources);
    window.addEventListener("storage", loadResources);

    return () => {
      window.removeEventListener("resourcesUpdated", loadResources);
      window.removeEventListener("storage", loadResources);
    };
  }, []);

  const filteredResources = resources.filter((resource) => {
    const term = search.toLowerCase();

    const matchesSearch =
      resource.title.toLowerCase().includes(term) ||
      resource.description.toLowerCase().includes(term) ||
      resource.category.toLowerCase().includes(term);

    const matchesCategory =
      selectedCategory === "All" ||
      resource.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div style={styles.container}>
      <h1>Women Support Resources</h1>

      <p>Explore useful information and support resources.</p>

      <div style={styles.filters}>
        <input
          placeholder="Search resources..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={styles.input}
        >
          <option value="All">All Categories</option>
          <option value="Women's Rights">Women's Rights</option>
          <option value="Scheme">Scheme</option>
          <option value="Helpline">Helpline</option>
          <option value="Organization">Organization</option>
        </select>
      </div>

      <div style={styles.resourceList}>
        {filteredResources.length > 0 ? (
          filteredResources.map((resource) => (
            <div key={resource.id} style={styles.card}>
              <h3>{resource.title}</h3>
              <p>{resource.category}</p>
              <p>{resource.description}</p>
            </div>
          ))
        ) : (
          <h3>No resources found</h3>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    textAlign: "center",
    padding: "40px 20px",
    boxSizing: "border-box"
  },
  filters: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "10px",
    margin: "20px"
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #aaa",
    minWidth: "200px"
  },
  resourceList: {
    maxWidth: "800px",
    margin: "auto"
  },
  card: {
    background: "rgba(255,255,255,0.08)",
    padding: "15px",
    margin: "15px 0",
    borderRadius: "10px"
  }
};

export default Resources;