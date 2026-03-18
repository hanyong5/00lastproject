"use client";

import {
  Button,
  Input,
  Textarea,
  Select,
  Checkbox,
  Radio,
  Switch,
  Label,
  Badge,
  Avatar,
  Icon,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  List,
  ListItem,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeaderCell,
  TableCell,
  Pagination,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Modal,
  Drawer,
  DrawerHeader,
  DrawerContent,
  Tooltip,
  Popover,
  useToast,
  Alert,
  Breadcrumb,
  Container,
  Grid,
  Stack,
  Divider,
  Skeleton,
} from "@/components/ui";
import { theme } from "@/theme/tokens";
import { useState } from "react";

const { colors } = theme;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: theme.spacing[48] }}>
      <h2 style={{ fontSize: theme.typography.sizes.h2.size, marginBottom: theme.spacing[16], color: colors.text.default }}>{title}</h2>
      {children}
    </section>
  );
}

export default function StyleCompPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [page, setPage] = useState(1);
  const toast = useToast();

  return (
    <div style={{ minHeight: "100vh", backgroundColor: theme.colors.background.primary }}>
      <Container>
        <Stack gap={24} style={{ paddingTop: theme.spacing[24], paddingBottom: theme.spacing[48] }}>
          <Breadcrumb
            items={[
              { label: "홈", href: "/" },
              { label: "스타일 컴포넌트" },
            ]}
          />
          <h1 style={{ fontSize: "2rem", fontWeight: 700, color: colors.text.default }}>디자인 시스템 컴포넌트</h1>
          <p style={{ color: colors.text.muted }}>JSON 테마(hancom 스타일) 기반 UI 컴포넌트 갤러리입니다.</p>

          <Section title="Button">
            <Stack direction="row" gap={12} style={{ flexWrap: "wrap" }}>
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button size="sm" variant="primary">Small</Button>
              <Button pill variant="primary">Pill</Button>
            </Stack>
          </Section>

          <Section title="Input & Textarea & Select">
            <Stack gap={16} style={{ maxWidth: "400px" }}>
              <div>
                <Label>이메일</Label>
                <Input placeholder="email@example.com" style={{ marginTop: theme.spacing[4] }} />
              </div>
              <div>
                <Label>메모</Label>
                <Textarea placeholder="메모를 입력하세요" style={{ marginTop: theme.spacing[4] }} />
              </div>
              <div>
                <Label>선택</Label>
                <Select
                  options={[
                    { value: "a", label: "옵션 A" },
                    { value: "b", label: "옵션 B" },
                  ]}
                  placeholder="선택하세요"
                  style={{ marginTop: theme.spacing[4] }}
                />
              </div>
            </Stack>
          </Section>

          <Section title="Checkbox, Radio, Switch">
            <Stack gap={16}>
              <Checkbox label="동의합니다" defaultChecked />
              <Stack direction="row" gap={24}>
                <Radio name="g" label="A" value="a" />
                <Radio name="g" label="B" value="b" />
              </Stack>
              <Switch label="알림 켜기" checked={false} onChange={() => {}} />
            </Stack>
          </Section>

          <Section title="Label, Badge, Avatar, Icon">
            <Stack direction="row" gap={16} align="center" style={{ flexWrap: "wrap" }}>
              <Label>레이블</Label>
              <Badge>기본</Badge>
              <Badge variant="primary">Primary</Badge>
              <Badge variant="success">성공</Badge>
              <Badge variant="danger">위험</Badge>
              <Avatar fallback="AB" />
              <Avatar src="" fallback="유저" size="guild" />
              <Icon size="md">◆</Icon>
            </Stack>
          </Section>

          <Section title="Card">
            <Grid cols={3} gap={16}>
              <Card>
                <CardHeader>
                  <CardTitle>카드 제목</CardTitle>
                </CardHeader>
                <CardContent>카드 본문 내용입니다.</CardContent>
              </Card>
              <Card variant="elevated">
                <CardTitle>Elevated</CardTitle>
                <CardContent>그림자가 있는 카드</CardContent>
              </Card>
              <Card variant="filled">
                <CardTitle>Filled</CardTitle>
                <CardContent>배경 채움 카드</CardContent>
              </Card>
            </Grid>
          </Section>

          <Section title="List">
            <List style={{ maxWidth: "320px", border: `1px solid ${colors.border.default}`, borderRadius: theme.radii.sm }}>
              <ListItem>항목 1</ListItem>
              <ListItem>항목 2</ListItem>
              <ListItem disabled>비활성</ListItem>
            </List>
          </Section>

          <Section title="Table">
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeaderCell>이름</TableHeaderCell>
                  <TableHeaderCell>역할</TableHeaderCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>홍길동</TableCell>
                  <TableCell>관리자</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>김철수</TableCell>
                  <TableCell>멤버</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Section>

          <Section title="Pagination">
            <Pagination page={page} totalPages={10} onPageChange={setPage} />
          </Section>

          <Section title="Tabs">
            <Tabs defaultValue="tab1">
              <TabsList>
                <TabsTrigger value="tab1">탭 1</TabsTrigger>
                <TabsTrigger value="tab2">탭 2</TabsTrigger>
              </TabsList>
              <TabsContent value="tab1">탭 1 콘텐츠</TabsContent>
              <TabsContent value="tab2">탭 2 콘텐츠</TabsContent>
            </Tabs>
          </Section>

          <Section title="Accordion">
            <Accordion defaultValue="a1">
              <AccordionItem value="a1">
                <AccordionTrigger>섹션 1</AccordionTrigger>
                <AccordionContent>아코디언 본문 1</AccordionContent>
              </AccordionItem>
              <AccordionItem value="a2">
                <AccordionTrigger>섹션 2</AccordionTrigger>
                <AccordionContent>아코디언 본문 2</AccordionContent>
              </AccordionItem>
            </Accordion>
          </Section>

          <Section title="Modal & Drawer">
            <Stack direction="row" gap={12}>
              <Button onClick={() => setModalOpen(true)}>모달 열기</Button>
              <Button variant="secondary" onClick={() => setDrawerOpen(true)}>드로어 열기</Button>
            </Stack>
            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="모달 제목">
              <p style={{ color: colors.text.muted }}>모달 내용입니다.</p>
              <Button onClick={() => setModalOpen(false)} style={{ marginTop: theme.spacing[16] }}>닫기</Button>
            </Modal>
            <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
              <DrawerHeader>드로어 제목</DrawerHeader>
              <DrawerContent>드로어 본문</DrawerContent>
            </Drawer>
          </Section>

          <Section title="Tooltip & Popover">
            <Stack direction="row" gap={16}>
              <Tooltip content="툴팁 텍스트">
                <Button variant="secondary">툴팁 위에 올리기</Button>
              </Tooltip>
              <Popover
                trigger={<Button variant="secondary">팝오버</Button>}
                content={<div>팝오버 내용</div>}
              />
            </Stack>
          </Section>

          <Section title="Toast">
            <Button onClick={() => toast.add("토스트 메시지")}>토스트 띄우기</Button>
          </Section>

          <Section title="Alert">
            <Stack gap={12}>
              <Alert variant="info" title="정보">정보 알림입니다.</Alert>
              <Alert variant="success">성공 메시지</Alert>
              <Alert variant="warning" title="경고">경고 내용</Alert>
              <Alert variant="danger">오류 메시지</Alert>
            </Stack>
          </Section>

          <Section title="Breadcrumb">
            <Breadcrumb
              items={[
                { label: "홈", href: "/" },
                { label: "스타일", href: "/stylecomp" },
                { label: "현재" },
              ]}
            />
          </Section>

          <Section title="Container, Grid, Stack, Divider">
            <Container maxWidth="md">
              <p style={{ color: colors.text.muted }}>Container (maxWidth: md)</p>
            </Container>
            <Grid cols={4} gap={16}>
              {[1, 2, 3, 4].map((i) => (
                <Card key={i}>
                  <CardContent>Grid 아이템 {i}</CardContent>
                </Card>
              ))}
            </Grid>
            <Stack direction="row" gap={8} align="center">
              <span>Stack</span>
              <Divider orientation="vertical" />
              <span>항목</span>
            </Stack>
          </Section>

          <Section title="Skeleton">
            <Stack gap={12}>
              <Skeleton variant="text" width="80%" />
              <Skeleton variant="text" width="60%" />
              <Skeleton variant="rectangular" height={80} />
            </Stack>
          </Section>
        </Stack>
      </Container>
    </div>
  );
}
