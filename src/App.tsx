import { useState } from 'react'
import './index.css'

import { Button } from './components/Button'
import { Input, Select, Textarea, WordTile } from './components/Input'
import { Badge } from './components/Badge'
import { Card, ChoiceCard } from './components/Card'
import { Modal, ModalHeader, ModalFooter } from './components/Modal'
import { ToastProvider, useToast } from './components/Toast'
import { Avatar } from './components/Avatar'
import { Display, H1, H2, H3, H4, Subtitle, Body, Small, Caption, Label } from './components/Typography'
import { Divider } from './components/Divider'
import { Spinner } from './components/Spinner'
import { ProgressBar } from './components/ProgressBar'
import { StreakChip, XpChip, HeartsChip, GemsChip } from './components/Chip'

import {
  Flame, Heart, Star, Trophy, Globe, BookOpen,
  Search, Mail, Lock, CheckCircle2, X, ArrowRight,
  Volume2, Mic, MessageCircle, Target,
} from 'lucide-react'

/* ────────────────────────────────────────────
   Layout helpers
──────────────────────────────────────────── */
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: 64 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28, paddingBottom: 14, borderBottom: '2px solid var(--duo-border)' }}>
        <H3>{title}</H3>
      </div>
      {children}
    </section>
  )
}

function Row({ children, gap = 12, wrap = true, style }: { children: React.ReactNode; gap?: number; wrap?: boolean; style?: React.CSSProperties }) {
  return (
    <div style={{ display: 'flex', flexWrap: wrap ? 'wrap' : 'nowrap', alignItems: 'center', gap, ...style }}>
      {children}
    </div>
  )
}

function Grid({ children, cols = 2, gap = 16 }: { children: React.ReactNode; cols?: number; gap?: number }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap }}>
      {children}
    </div>
  )
}

/* ────────────────────────────────────────────
   Toast demo — needs context
──────────────────────────────────────────── */
function ToastDemo() {
  const { toast } = useToast()
  return (
    <Row>
      <Button variant="green" icon={<CheckCircle2 size={16} />} onClick={() => toast({ type: 'success', title: 'Correto! +10 XP', description: 'Ótimo trabalho, continue assim!' })}>Correto</Button>
      <Button variant="red" icon={<X size={16} />} onClick={() => toast({ type: 'error', title: 'Resposta errada', description: 'A resposta certa era "obrigado".' })}>Errado</Button>
      <Button variant="yellow" icon={<Flame size={16} />} onClick={() => toast({ type: 'warning', title: 'Última chance!', description: 'Só 1 coração restante.' })}>Aviso</Button>
      <Button variant="blue" icon={<Star size={16} />} onClick={() => toast({ type: 'info', title: 'Nova conquista!', description: 'Você completou 7 dias seguidos.' })}>Info</Button>
    </Row>
  )
}

/* ────────────────────────────────────────────
   Simulated lesson exercise
──────────────────────────────────────────── */
function LessonDemo() {
  const [selected, setSelected] = useState<string | null>(null)
  const [checked, setChecked] = useState(false)
  const correct = 'obrigado'

  const options = ['obrigado', 'por favor', 'bom dia', 'até logo']

  const reset = () => { setSelected(null); setChecked(false) }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Top bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--duo-gray-400)', display: 'flex' }}>
          <X size={20} />
        </button>
        <div style={{ flex: 1 }}>
          <ProgressBar value={35} />
        </div>
        <HeartsChip value={5} size="sm" />
      </div>

      {/* Question */}
      <div style={{ textAlign: 'center', padding: '8px 0' }}>
        <Small style={{ color: 'var(--duo-gray-400)', marginBottom: 8, display: 'block' }}>SELECIONE A TRADUÇÃO CORRETA</Small>
        <H2 style={{ color: 'var(--duo-dark)' }}>thank you</H2>
        <button style={{ marginTop: 8, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--duo-blue)' }}>
          <Volume2 size={28} />
        </button>
      </div>

      {/* Choices */}
      <Grid cols={2} gap={10}>
        {options.map((opt) => (
          <ChoiceCard
            key={opt}
            selected={selected === opt && !checked}
            correct={checked && opt === correct}
            wrong={checked && selected === opt && opt !== correct}
            onClick={() => !checked && setSelected(opt)}
          >
            {opt}
          </ChoiceCard>
        ))}
      </Grid>

      {/* Result banner */}
      {checked && (
        <div className={selected === correct ? 'duo-result-correct' : 'duo-result-wrong'} style={{ borderRadius: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {selected === correct ? (
              <>
                <CheckCircle2 size={28} color="var(--duo-green)" />
                <div>
                  <div style={{ fontWeight: 900, fontSize: 18, color: 'var(--duo-green-dark)' }}>Correto!</div>
                  <Small style={{ color: 'var(--duo-green-dark)' }}>Bom trabalho</Small>
                </div>
                <div style={{ marginLeft: 'auto' }}><XpChip value={10} size="sm" /></div>
              </>
            ) : (
              <>
                <X size={28} color="var(--duo-red)" />
                <div>
                  <div style={{ fontWeight: 900, fontSize: 18, color: 'var(--duo-red-dark)' }}>Errado</div>
                  <Small style={{ color: 'var(--duo-red-dark)' }}>Resposta: <strong>{correct}</strong></Small>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Action button */}
      <Button
        variant={checked ? (selected === correct ? 'green' : 'red') : selected ? 'green' : 'outline'}
        fullWidth
        size="lg"
        onClick={() => { if (!checked && selected) setChecked(true); else reset() }}
        disabled={!selected && !checked}
      >
        {checked ? 'CONTINUAR' : 'VERIFICAR'}
      </Button>
    </div>
  )
}

/* ────────────────────────────────────────────
   Word bank demo
──────────────────────────────────────────── */
function WordBankDemo() {
  const words = ['Eu', 'tenho', 'um', 'gato', 'bonito', 'muito']
  const [selected, setSelected] = useState<string[]>([])
  const toggle = (w: string) =>
    setSelected((p) => p.includes(w) ? p.filter((x) => x !== w) : [...p, w])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ minHeight: 52, border: '2px dashed var(--duo-border)', borderRadius: 14, padding: '8px 12px', display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
        {selected.length === 0
          ? <Small style={{ color: 'var(--duo-gray-400)' }}>Toque nas palavras abaixo</Small>
          : selected.map((w) => <WordTile key={w} selected onClick={() => toggle(w)}>{w}</WordTile>)
        }
      </div>
      <Divider />
      <Row gap={8}>
        {words.map((w) => (
          <WordTile key={w} selected={selected.includes(w)} onClick={() => toggle(w)}>{w}</WordTile>
        ))}
      </Row>
    </div>
  )
}

/* ────────────────────────────────────────────
   Main App
──────────────────────────────────────────── */
function AppContent() {
  const [modal1, setModal1] = useState(false)
  const [modal2, setModal2] = useState(false)
  const [modal3, setModal3] = useState(false)
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState(40)

  const handleLoad = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 2000)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--duo-snow)' }}>

      {/* ── Hero / Header ── */}
      <div style={{
        background: 'var(--duo-green)',
        padding: '48px 24px 56px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* decorative circles */}
        <div style={{ position: 'absolute', top: -40, left: -40, width: 180, height: 180, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
        <div style={{ position: 'absolute', bottom: -60, right: -30, width: 220, height: 220, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />

        <div style={{ fontSize: 64, marginBottom: 12, lineHeight: 1 }}>🦉</div>
        <Display style={{ color: 'white', marginBottom: 10 }}>Duolingo UI Kit</Display>
        <Subtitle style={{ color: 'rgba(255,255,255,0.85)', maxWidth: 420, margin: '0 auto 28px' }}>
          Design system completo baseado na identidade visual do Duolingo.
        </Subtitle>
        <Row gap={10} style={{ justifyContent: 'center' }}>
          <StreakChip value={47} size="md" />
          <XpChip value={1240} size="md" />
          <HeartsChip value={5} size="md" />
          <GemsChip value={320} size="md" />
        </Row>
      </div>

      {/* ── Content ── */}
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '56px 24px' }}>

        {/* Cores */}
        <Section title="🎨 Paleta de Cores">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: 12 }}>
            {[
              { label: 'Green', hex: '#58cc02' },
              { label: 'Green Dark', hex: '#58a700' },
              { label: 'Green Light', hex: '#d7ffb8' },
              { label: 'Blue', hex: '#1cb0f6' },
              { label: 'Blue Dark', hex: '#0095d9' },
              { label: 'Blue Light', hex: '#ddf4ff' },
              { label: 'Yellow', hex: '#ffc715' },
              { label: 'Orange', hex: '#ff9600' },
              { label: 'Red', hex: '#ff4b4b' },
              { label: 'Red Dark', hex: '#ea2b2b' },
              { label: 'Purple', hex: '#a560e8' },
              { label: 'Pink', hex: '#ff86d0' },
              { label: 'Dark', hex: '#3c3c3c' },
              { label: 'Gray 600', hex: '#6f6f6f' },
              { label: 'Gray 200', hex: '#d5d5d5' },
              { label: 'Snow', hex: '#f7f7f7', border: '#e5e5e5' },
            ].map(({ label, hex, border }) => (
              <div key={hex} style={{ textAlign: 'center' }}>
                <div style={{ height: 48, borderRadius: 12, background: hex, border: border ? `2px solid ${border}` : '2px solid transparent', marginBottom: 6 }} />
                <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--duo-dark)' }}>{label}</div>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--duo-gray-400)', fontFamily: 'monospace' }}>{hex}</div>
              </div>
            ))}
          </div>
        </Section>

        {/* Tipografia */}
        <Section title="✏️ Tipografia — Nunito">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <Display>Display — 48px / 900</Display>
            <H1>Heading 1 — 36px / 900</H1>
            <H2>Heading 2 — 28px / 900</H2>
            <H3>Heading 3 — 22px / 800</H3>
            <H4>Heading 4 — 18px / 800</H4>
            <Divider />
            <Subtitle>Subtitle — 17px / 700. Texto descritivo de seções e subtítulos.</Subtitle>
            <Body>Body — 16px / 600. Conteúdo principal com boa legibilidade.</Body>
            <Small>Small — 14px / 600. Informação secundária e metadados.</Small>
            <Caption>Caption — 12px / 700 UPPERCASE</Caption>
            <Label>Label — 13px / 800 UPPERCASE</Label>
          </div>
        </Section>

        {/* Botões */}
        <Section title="🔘 Botões">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div>
              <Label style={{ display: 'block', marginBottom: 12, color: 'var(--duo-gray-400)' }}>Variantes</Label>
              <Row gap={12}>
                <Button variant="green">Green</Button>
                <Button variant="blue">Blue</Button>
                <Button variant="red">Red</Button>
                <Button variant="yellow">Yellow</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
              </Row>
            </div>
            <div>
              <Label style={{ display: 'block', marginBottom: 12, color: 'var(--duo-gray-400)' }}>Tamanhos</Label>
              <Row gap={12}>
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
                <Button size="xl">X-Large</Button>
              </Row>
            </div>
            <div>
              <Label style={{ display: 'block', marginBottom: 12, color: 'var(--duo-gray-400)' }}>Com ícones</Label>
              <Row gap={12}>
                <Button icon={<Globe size={16} />}>Começar</Button>
                <Button variant="blue" icon={<Mic size={16} />}>Falar</Button>
                <Button variant="outline" icon={<BookOpen size={16} />}>Lição</Button>
                <Button variant="green" icon={<ArrowRight size={16} />} iconPosition="right">Continuar</Button>
              </Row>
            </div>
            <div>
              <Label style={{ display: 'block', marginBottom: 12, color: 'var(--duo-gray-400)' }}>Estados</Label>
              <Row gap={12}>
                <Button loading onClick={handleLoad}>Carregando</Button>
                <Button disabled>Desativado</Button>
                <Button variant="outline" loading={loading} onClick={handleLoad}>
                  {loading ? 'Salvando...' : 'Salvar'}
                </Button>
              </Row>
            </div>
            <div>
              <Label style={{ display: 'block', marginBottom: 12, color: 'var(--duo-gray-400)' }}>Full Width</Label>
              <Button fullWidth size="lg">CONTINUAR</Button>
            </div>
          </div>
        </Section>

        {/* Chips gamification */}
        <Section title="🎮 Gamification Chips">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div>
              <Label style={{ display: 'block', marginBottom: 12, color: 'var(--duo-gray-400)' }}>Tipos</Label>
              <Row gap={12}>
                <StreakChip value={47} />
                <XpChip value={1240} />
                <HeartsChip value={5} />
                <GemsChip value={320} />
              </Row>
            </div>
            <div>
              <Label style={{ display: 'block', marginBottom: 12, color: 'var(--duo-gray-400)' }}>Tamanhos</Label>
              <Row gap={12}>
                <StreakChip value={12} size="sm" />
                <StreakChip value={12} size="md" />
                <StreakChip value={12} size="lg" />
              </Row>
            </div>
          </div>
        </Section>

        {/* Progress Bar */}
        <Section title="📊 Progress Bar">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <ProgressBar value={progress} showLabel />
            <ProgressBar value={65} color="var(--duo-blue)" showLabel />
            <ProgressBar value={30} color="var(--duo-red)" height={10} showLabel />
            <ProgressBar value={90} color="var(--duo-purple)" height={20} showLabel />
            <Row gap={12}>
              <Button size="sm" variant="outline" onClick={() => setProgress(Math.max(0, progress - 10))}>−10</Button>
              <Button size="sm" variant="green" onClick={() => setProgress(Math.min(100, progress + 10))}>+10 XP</Button>
            </Row>
          </div>
        </Section>

        {/* Badges */}
        <Section title="🏷️ Badges">
          <Row gap={10}>
            <Badge variant="green" icon={<CheckCircle2 size={12} />}>Verificado</Badge>
            <Badge variant="blue" icon={<Star size={12} />}>Premium</Badge>
            <Badge variant="yellow" icon={<Trophy size={12} />}>Ouro</Badge>
            <Badge variant="orange" icon={<Flame size={12} />}>Em chamas</Badge>
            <Badge variant="red" icon={<Heart size={12} />}>Favorito</Badge>
            <Badge variant="purple" icon={<Target size={12} />}>Liga Diamante</Badge>
            <Badge variant="gray">Rascunho</Badge>
          </Row>
        </Section>

        {/* Avatar */}
        <Section title="👤 Avatar">
          <Row gap={20}>
            <Avatar size={40} fallback="Ana Silva" />
            <Avatar size={48} fallback="João P" />
            <Avatar size={64} fallback="Maria L" />
            <Avatar size={80} fallback="Pedro C" streak={47} />
            <Avatar size={64} src="https://i.pravatar.cc/64?img=3" />
            <Avatar size={64} src="https://i.pravatar.cc/64?img=7" streak={12} />
          </Row>
        </Section>

        {/* Inputs */}
        <Section title="📝 Campos de Formulário">
          <Grid cols={2} gap={20}>
            <Input label="Nome" placeholder="Seu nome" />
            <Input label="E-mail" placeholder="email@exemplo.com" icon={<Mail size={15} />} />
            <Input label="Buscar" placeholder="Buscar lições..." icon={<Search size={15} />} />
            <Input label="Senha" type="password" placeholder="••••••••" icon={<Lock size={15} />} />
            <Input label="Correto" placeholder="obrigado" success helper="Resposta certa!" />
            <Input label="Com erro" placeholder="Digite algo" error="Este campo é obrigatório" />
            <Select
              label="Idioma"
              options={[
                { value: '', label: 'Selecione...' },
                { value: 'pt', label: '🇧🇷 Português' },
                { value: 'en', label: '🇺🇸 Inglês' },
                { value: 'es', label: '🇪🇸 Espanhol' },
                { value: 'fr', label: '🇫🇷 Francês' },
              ]}
            />
            <Input label="Com dica" placeholder="Digite aqui" helper="Mínimo de 3 caracteres" />
          </Grid>
          <div style={{ marginTop: 20 }}>
            <Textarea label="Observações" placeholder="Escreva algo..." rows={3} />
          </div>
        </Section>

        {/* Cards */}
        <Section title="🃏 Cards">
          <Grid cols={3} gap={16}>
            <Card>
              <Globe size={28} color="var(--duo-green)" style={{ marginBottom: 10 }} />
              <H4 style={{ marginBottom: 6 }}>Card Padrão</H4>
              <Body>Borda com sombra 3D característica do Duolingo.</Body>
            </Card>
            <Card variant="correct">
              <CheckCircle2 size={28} color="var(--duo-green)" style={{ marginBottom: 10 }} />
              <H4 style={{ marginBottom: 6, color: 'var(--duo-green-dark)' }}>Correto!</H4>
              <Body style={{ color: 'var(--duo-green-dark)' }}>Feedback visual de acerto.</Body>
            </Card>
            <Card variant="wrong">
              <X size={28} color="var(--duo-red)" style={{ marginBottom: 10 }} />
              <H4 style={{ marginBottom: 6, color: 'var(--duo-red-dark)' }}>Errado</H4>
              <Body style={{ color: 'var(--duo-red-dark)' }}>Feedback visual de erro.</Body>
            </Card>
          </Grid>

          {/* Course card */}
          <div style={{ marginTop: 16 }}>
            <Card>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ fontSize: 48, lineHeight: 1 }}>🇺🇸</div>
                <div style={{ flex: 1 }}>
                  <H4 style={{ marginBottom: 4 }}>Inglês</H4>
                  <Small style={{ marginBottom: 10, display: 'block' }}>Seção 2 · Lição 4</Small>
                  <ProgressBar value={72} showLabel />
                </div>
                <Button size="sm" variant="green" icon={<ArrowRight size={14} />} iconPosition="right">
                  Continuar
                </Button>
              </div>
            </Card>
          </div>

          {/* Streak card */}
          <div style={{ marginTop: 16 }}>
            <Card style={{ background: 'linear-gradient(135deg, #ff9600, #ffc715)', border: 'none', boxShadow: '0 4px 0 0 #e67e00' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ fontSize: 56, lineHeight: 1 }}>🔥</div>
                <div>
                  <H2 style={{ color: 'white', marginBottom: 4 }}>47 dias seguidos!</H2>
                  <Body style={{ color: 'rgba(255,255,255,0.85)' }}>Continue para não perder sua sequência.</Body>
                </div>
              </div>
            </Card>
          </div>
        </Section>

        {/* Exercício de lição */}
        <Section title="📚 Exercício de Lição">
          <Card>
            <LessonDemo />
          </Card>
        </Section>

        {/* Word Bank */}
        <Section title="🔤 Word Bank (Banco de Palavras)">
          <Card>
            <Small style={{ marginBottom: 16, display: 'block', color: 'var(--duo-gray-400)', textAlign: 'center' }}>
              ESCREVA ESTA FRASE EM PORTUGUÊS
            </Small>
            <H3 style={{ textAlign: 'center', marginBottom: 20 }}>I have a beautiful cat</H3>
            <WordBankDemo />
            <div style={{ marginTop: 16 }}>
              <Button variant="outline" fullWidth size="lg">VERIFICAR</Button>
            </div>
          </Card>
        </Section>

        {/* Spinner */}
        <Section title="⏳ Spinner">
          <Row gap={24}>
            <Spinner size={20} />
            <Spinner size={28} />
            <Spinner size={40} />
            <Spinner size={24} color="var(--duo-blue)" />
            <Spinner size={24} color="var(--duo-red)" />
            <Spinner size={24} color="var(--duo-purple)" />
          </Row>
        </Section>

        {/* Divider */}
        <Section title="─ Divisor">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <Divider />
            <Divider label="ou" />
            <Divider label="continuar com Google" />
          </div>
        </Section>

        {/* Toast */}
        <Section title="🔔 Toast / Notificações">
          <ToastDemo />
        </Section>

        {/* Modal */}
        <Section title="💬 Modais">
          <Row gap={12}>
            <Button variant="green" icon={<Trophy size={16} />} onClick={() => setModal1(true)}>
              Conquista!
            </Button>
            <Button variant="blue" icon={<MessageCircle size={16} />} onClick={() => setModal2(true)}>
              Confirmar
            </Button>
            <Button variant="red" onClick={() => setModal3(true)}>
              Perda de streak
            </Button>
          </Row>
        </Section>

      </div>

      {/* ── Modais ── */}
      <Modal open={modal1} onClose={() => setModal1(false)}>
        <ModalHeader emoji="🏆" title="Nova Conquista!" description="Você completou 7 lições seguidas. Incrível!" color="var(--duo-yellow)" />
        <div style={{ textAlign: 'center', margin: '16px 0' }}>
          <XpChip value={50} size="lg" />
        </div>
        <ModalFooter>
          <Button variant="yellow" fullWidth size="lg" onClick={() => setModal1(false)}>INCRÍVEL!</Button>
        </ModalFooter>
      </Modal>

      <Modal open={modal2} onClose={() => setModal2(false)}>
        <ModalHeader emoji="🤔" title="Tem certeza?" description="Você vai sair da lição. Seu progresso será perdido." color="var(--duo-blue)" />
        <ModalFooter>
          <Button variant="outline" fullWidth onClick={() => setModal2(false)}>Continuar lição</Button>
          <Button variant="red" fullWidth onClick={() => setModal2(false)}>Sair mesmo assim</Button>
        </ModalFooter>
      </Modal>

      <Modal open={modal3} onClose={() => setModal3(false)}>
        <ModalHeader emoji="💔" title="Você perdeu sua sequência" description="Sua sequência de 47 dias acabou. Não desista!" color="var(--duo-red)" />
        <div style={{ textAlign: 'center', margin: '16px 0' }}>
          <StreakChip value={0} size="lg" />
        </div>
        <ModalFooter>
          <Button variant="green" fullWidth size="lg" onClick={() => setModal3(false)}>COMEÇAR DE NOVO</Button>
          <Button variant="ghost" fullWidth onClick={() => setModal3(false)}>Talvez mais tarde</Button>
        </ModalFooter>
      </Modal>

    </div>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  )
}
