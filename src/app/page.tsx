"use client";

import {
  Navbar,
  Button,
  Container,
  Grid,
  Card,
  CardTitle,
  CardContent,
  Stack,
  Footer,
  Breadcrumb,
  Badge,
  Divider,
  Swiper,
} from "@/components/ui";
import { theme } from "@/theme/tokens";
import Link from "next/link";

const { colors } = theme;

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: theme.colors.background.primary,
      }}
    >
      <Navbar
        brand={
          <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>
            디자인 시스템
          </Link>
        }
        items={[
          { label: "회사소개", href: "/about" },
          { label: "제품", href: "/products" },
          { label: "게시판", href: "/board" },
        ]}
        drawerExtra={
          <a
            href="/stylecomp"
            onClick={() => {}}
            style={{
              display: "block",
              color: colors.text.muted,
              textDecoration: "none",
              fontSize: theme.typography.sizes.small.size,
              padding: theme.spacing[12],
              borderRadius: theme.radii.xs,
            }}
          >
            스타일 컴포넌트
          </a>
        }
      />

      <main style={{ flex: 1 }}>
        {/* Hero: 스와이퍼 슬라이드 (100vh, Unsplash 배경 3장) */}
        <Swiper
          height="100vh"
          autoplayInterval={5000}
          showArrows
          showDots
          slides={[
            {
              imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1920&q=80",
              overlay: "rgba(0,0,0,0.5)",
              children: (
                <Container>
                  <Stack gap={24} align="center" style={{ textAlign: "center" }}>
                    <Badge variant="primary">hancom 테마 기반</Badge>
                    <h1
                      style={{
                        fontSize: theme.typography.sizes.h1.size,
                        lineHeight: theme.typography.sizes.h1.lineHeight,
                        fontWeight: theme.typography.weights.bold,
                        color: colors.text.default,
                        margin: 0,
                      }}
                    >
                      디자인 시스템
                    </h1>
                    <p
                      style={{
                        fontSize: theme.typography.sizes.bodyLg.size,
                        color: colors.text.muted,
                        maxWidth: "560px",
                        margin: 0,
                      }}
                    >
                      JSON 테마를 기반으로 한 일관된 UI 컴포넌트 라이브러리입니다.
                      Button, Card, Modal 등 30여 개 컴포넌트를 제공합니다.
                    </p>
                    <Stack direction="row" gap={12} justify="center" style={{ flexWrap: "wrap" }}>
                      <Link href="/stylecomp">
                        <Button variant="primary">컴포넌트 갤러리</Button>
                      </Link>
                      <Link href="/stylecomp#Button">
                        <Button variant="secondary">시작하기</Button>
                      </Link>
                    </Stack>
                  </Stack>
                </Container>
              ),
            },
            {
              imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80",
              overlay: "rgba(0,0,0,0.5)",
              children: (
                <Container>
                  <Stack gap={24} align="center" style={{ textAlign: "center" }}>
                    <h1
                      style={{
                        fontSize: theme.typography.sizes.h1.size,
                        lineHeight: theme.typography.sizes.h1.lineHeight,
                        fontWeight: theme.typography.weights.bold,
                        color: colors.text.default,
                        margin: 0,
                      }}
                    >
                      일관된 디자인
                    </h1>
                    <p
                      style={{
                        fontSize: theme.typography.sizes.bodyLg.size,
                        color: colors.text.muted,
                        maxWidth: "560px",
                        margin: 0,
                      }}
                    >
                      색상, 타이포그래피, 간격을 하나의 테마로 관리하세요.
                    </p>
                    <Link href="/stylecomp">
                      <Button variant="primary">컴포넌트 보기</Button>
                    </Link>
                  </Stack>
                </Container>
              ),
            },
            {
              imageUrl: "https://images.unsplash.com/photo-1557683316-973673baf926?w=1920&q=80",
              overlay: "rgba(0,0,0,0.5)",
              children: (
                <Container>
                  <Stack gap={24} align="center" style={{ textAlign: "center" }}>
                    <h1
                      style={{
                        fontSize: theme.typography.sizes.h1.size,
                        lineHeight: theme.typography.sizes.h1.lineHeight,
                        fontWeight: theme.typography.weights.bold,
                        color: colors.text.default,
                        margin: 0,
                      }}
                    >
                      빠르게 시작하기
                    </h1>
                    <p
                      style={{
                        fontSize: theme.typography.sizes.bodyLg.size,
                        color: colors.text.muted,
                        maxWidth: "560px",
                        margin: 0,
                      }}
                    >
                      스타일 컴포넌트 페이지에서 모든 UI를 확인하고 복사해 사용하세요.
                    </p>
                    <Link href="/stylecomp">
                      <Button variant="primary">스타일 컴포넌트</Button>
                    </Link>
                  </Stack>
                </Container>
              ),
            },
          ]}
        />

        <Divider />

        {/* Features */}
        <section
          style={{ padding: `${theme.spacing[48]} ${theme.spacing[24]}` }}
        >
          <Container>
            <Breadcrumb items={[{ label: "홈" }]} />
            <h2
              style={{
                fontSize: theme.typography.sizes.h2.size,
                fontWeight: theme.typography.weights.bold,
                color: colors.text.default,
                marginBottom: theme.spacing[32],
                textAlign: "center",
              }}
            >
              제공 컴포넌트
            </h2>
            <Grid cols={3} gap={24}>
              <Card variant="elevated">
                <CardTitle>폼 & 입력</CardTitle>
                <CardContent>
                  Button, Input, Textarea, Select, Checkbox, Radio, Switch,
                  Label
                </CardContent>
              </Card>
              <Card variant="elevated">
                <CardTitle>표시 & 데이터</CardTitle>
                <CardContent>
                  Badge, Avatar, Icon, Card, List, Table, Pagination
                </CardContent>
              </Card>
              <Card variant="elevated">
                <CardTitle>레이아웃 & 네비</CardTitle>
                <CardContent>
                  Navbar, Sidebar, Breadcrumb, Footer, Container, Grid, Stack,
                  Divider, Skeleton
                </CardContent>
              </Card>
            </Grid>
          </Container>
        </section>

        {/* CTA */}
        <section
          style={{
            padding: theme.spacing[48],
            backgroundColor: theme.colors.background.secondary,
            textAlign: "center",
          }}
        >
          <Container>
            <Stack gap={16} align="center">
              <h2
                style={{
                  fontSize: theme.typography.sizes.h2.size,
                  color: colors.text.default,
                  margin: 0,
                }}
              >
                모든 컴포넌트 미리보기
              </h2>
              <p style={{ color: colors.text.muted, margin: 0 }}>
                스타일 컴포넌트 페이지에서 각 컴포넌트를 확인하세요.
              </p>
              <Link href="/stylecomp">
                <Button variant="primary">스타일 컴포넌트로 이동</Button>
              </Link>
            </Stack>
          </Container>
        </section>
      </main>

      <Footer
        brand="디자인 시스템"
        bottom={
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: theme.spacing[16],
            }}
          >
            <span>© 디자인 시스템 (JSON 테마 기반)</span>
            <span>
              <Link
                href="/"
                style={{ color: "inherit", marginRight: theme.spacing[16] }}
              >
                홈
              </Link>
              <Link href="/stylecomp" style={{ color: "inherit" }}>
                스타일 컴포넌트
              </Link>
            </span>
          </div>
        }
      />
    </div>
  );
}
