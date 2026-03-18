import Link from "next/link";
import { Navbar, Footer, Container } from "@/components/ui";

export default function ProductsPage() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar
        brand={<Link href="/" style={{ color: "inherit", textDecoration: "none" }}>디자인 시스템</Link>}
        items={[
          { label: "회사소개", href: "/about" },
          { label: "제품", href: "/products" },
          { label: "게시판", href: "/board" },
        ]}
      />
      <main style={{ flex: 1, padding: "2rem" }}>
        <Container>
          <h1>제품</h1>
          <p>제품 소개 페이지입니다.</p>
        </Container>
      </main>
      <Footer brand="디자인 시스템" bottom={<span>© 디자인 시스템</span>} />
    </div>
  );
}
