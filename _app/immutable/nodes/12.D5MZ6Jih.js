const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["/soya-ui-docs/_app/immutable/chunks/CfZntF_6.js","/soya-ui-docs/_app/immutable/chunks/CTqRXdr_.js"])))=>i.map(i=>d[i]);
import{At as e,B as t,Ct as n,F as r,L as i,Mt as a,N as o,O as s,Pt as c,Q as l,T as u,Y as d,a as f,ct as p,dt as m,g as h,ht as g,it as _,j as v,jt as y,lt as b,n as x,nt as S,ot as C,pt as w,q as T,s as E,st as D,tt as O,u as k,wt as A}from"../chunks/CTqRXdr_.js";import{l as j}from"../chunks/CY4OFmUJ.js";import{t as M}from"../chunks/HclGiUj8.js";import"../chunks/xihTtKlq.js";import{t as N}from"../chunks/j8ZEo2IL.js";import{n as P}from"../chunks/BOVdgVU0.js";import{t as F}from"../chunks/u7CY4XgT.js";import{n as I,t as L}from"../chunks/B7kUnGLp.js";import{t as R}from"../chunks/C7ezcy1d.js";import{t as z}from"../chunks/qi-l1Ec-.js";import{t as B}from"../chunks/uQcfLCk1.js";import{t as V}from"../chunks/CUoOBF39.js";import{t as H}from"../chunks/ComOb3J4.js";import{n as U,t as W}from"../chunks/CXGMxtfH.js";import{a as G,o as K}from"../chunks/D41EpgkP.js";import{n as q}from"../chunks/BlvPGbg_.js";import{n as ee,t as te}from"../chunks/8U6dh73n.js";import{t as ne}from"../chunks/COPSWS8Q.js";import{t as J}from"../chunks/CfTUTxaP.js";var Y=c({entries:()=>Z,load:()=>X}),X=({params:e})=>(e.slug===`scroll-to-top`&&ee(308,`${j}/components/scroll-top/`),K.some(t=>t.slug===e.slug)||te(404,`Recipe not found.`),{slug:e.slug});function Z(){return[...K.map(({slug:e})=>({slug:e})),{slug:`scroll-to-top`}]}var Q={"date-picker":{ko:`<script lang="ts">
  import { Button, Calendar, CodeBlock, Popover } from 'soya-ui';
  import type { CalendarValue } from 'soya-ui';

  let open = $state(false);
  let value = $state<CalendarValue>(new Date(2026, 8, 24));
  let formatted = $derived(
    value instanceof Date
      ? new Intl.DateTimeFormat('ko-KR', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }).format(value)
      : '날짜를 선택하세요',
  );
  let stateJson = $derived(JSON.stringify({ open, selectedDate: formatted }, null, 2));
<\/script>

<Popover bind:open align="start">
  {#snippet trigger(props)}
    <Button {...props} variant="secondary" aria-label={'날짜 선택'}>
      {formatted}
    </Button>
  {/snippet}
  <Calendar
    mode="single"
    bind:value
    locale={'ko-KR'}
    label={'예약 날짜'}
    previousMonthLabel={'이전 달'}
    nextMonthLabel={'다음 달'}
    onvaluechange={(next) => {
      if (next instanceof Date) open = false;
    }}
  />
</Popover>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />
`,en:`<script lang="ts">
  import { Button, Calendar, CodeBlock, Popover } from 'soya-ui';
  import type { CalendarValue } from 'soya-ui';

  let open = $state(false);
  let value = $state<CalendarValue>(new Date(2026, 8, 24));
  let formatted = $derived(
    value instanceof Date
      ? new Intl.DateTimeFormat('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }).format(value)
      : 'Choose a date',
  );
  let stateJson = $derived(JSON.stringify({ open, selectedDate: formatted }, null, 2));
<\/script>

<Popover bind:open align="start">
  {#snippet trigger(props)}
    <Button {...props} variant="secondary" aria-label={'Choose date'}>
      {formatted}
    </Button>
  {/snippet}
  <Calendar
    mode="single"
    bind:value
    locale={'en-US'}
    label={'Reservation date'}
    previousMonthLabel={'Previous month'}
    nextMonthLabel={'Next month'}
    onvaluechange={(next) => {
      if (next instanceof Date) open = false;
    }}
  />
</Popover>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />
`},"date-range-filter":{ko:`<script lang="ts">
  import { Button, CodeBlock, Field, Input } from 'soya-ui';

  let presets = $derived([
    { id: 'week', label: '최근 7일', start: '2026-09-17', end: '2026-09-23' },
    { id: 'month', label: '최근 30일', start: '2026-08-25', end: '2026-09-23' },
    {
      id: 'current-month',
      label: '이번 달',
      start: '2026-09-01',
      end: '2026-09-23',
    },
  ]);
  const fixtureToday = '2026-09-23';
  const initialRange = { start: '2026-09-17', end: fixtureToday };
  let start = $state(initialRange.start);
  let end = $state(initialRange.end);
  let invalidOrder = $derived(Boolean(start && end && start > end));
  let activePreset = $derived(
    presets.find((preset) => preset.start === start && preset.end === end)?.id ?? 'custom',
  );
  let stateJson = $derived(
    JSON.stringify(
      { start, end, activePreset, invalidOrder, referenceDate: fixtureToday },
      null,
      2,
    ),
  );

  function applyPreset(preset: (typeof presets)[number]) {
    start = preset.start;
    end = preset.end;
  }

  function resetRange() {
    start = initialRange.start;
    end = initialRange.end;
  }
<\/script>

<div class="example-stack date-recipe">
  <div class="preset-row" role="group" aria-label={'기간 프리셋'}>
    {#each presets as preset (preset.id)}
      <Button
        size="sm"
        variant={activePreset === preset.id ? 'primary' : 'secondary'}
        aria-pressed={activePreset === preset.id}
        onclick={() => applyPreset(preset)}>{preset.label}</Button
      >
    {/each}
    <Button size="sm" variant="ghost" onclick={resetRange}>{'기간 초기화'}</Button>
  </div>
  <div class="date-fields">
    <Field
      label={'시작일'}
      required
      error={invalidOrder ? '시작일은 종료일보다 늦을 수 없습니다.' : undefined}
    >
      {#snippet children({ id, describedBy, invalid })}
        <Input
          {id}
          bind:value={start}
          type="date"
          aria-describedby={describedBy}
          invalid={invalid || invalidOrder}
          required
        />
      {/snippet}
    </Field>
    <Field label={'종료일'} required>
      {#snippet children({ id, describedBy, invalid })}
        <Input
          {id}
          bind:value={end}
          type="date"
          aria-describedby={describedBy}
          invalid={invalid || invalidOrder}
          required
        />
      {/snippet}
    </Field>
  </div>
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .date-recipe,
  .date-fields {
    min-inline-size: 0;
  }
  .preset-row {
    display: flex;
    flex-wrap: wrap;
    gap: var(--soya-space-2);
  }
  .date-fields {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--soya-space-4);
  }
  @media (max-width: 32rem) {
    .date-fields {
      grid-template-columns: 1fr;
    }
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { Button, CodeBlock, Field, Input } from 'soya-ui';

  let presets = $derived([
    { id: 'week', label: 'Last 7 days', start: '2026-09-17', end: '2026-09-23' },
    { id: 'month', label: 'Last 30 days', start: '2026-08-25', end: '2026-09-23' },
    {
      id: 'current-month',
      label: 'This month',
      start: '2026-09-01',
      end: '2026-09-23',
    },
  ]);
  const fixtureToday = '2026-09-23';
  const initialRange = { start: '2026-09-17', end: fixtureToday };
  let start = $state(initialRange.start);
  let end = $state(initialRange.end);
  let invalidOrder = $derived(Boolean(start && end && start > end));
  let activePreset = $derived(
    presets.find((preset) => preset.start === start && preset.end === end)?.id ?? 'custom',
  );
  let stateJson = $derived(
    JSON.stringify(
      { start, end, activePreset, invalidOrder, referenceDate: fixtureToday },
      null,
      2,
    ),
  );

  function applyPreset(preset: (typeof presets)[number]) {
    start = preset.start;
    end = preset.end;
  }

  function resetRange() {
    start = initialRange.start;
    end = initialRange.end;
  }
<\/script>

<div class="example-stack date-recipe">
  <div class="preset-row" role="group" aria-label={'Date range presets'}>
    {#each presets as preset (preset.id)}
      <Button
        size="sm"
        variant={activePreset === preset.id ? 'primary' : 'secondary'}
        aria-pressed={activePreset === preset.id}
        onclick={() => applyPreset(preset)}>{preset.label}</Button
      >
    {/each}
    <Button size="sm" variant="ghost" onclick={resetRange}>{'Reset range'}</Button>
  </div>
  <div class="date-fields">
    <Field
      label={'Start date'}
      required
      error={invalidOrder ? 'Start date cannot be later than end date.' : undefined}
    >
      {#snippet children({ id, describedBy, invalid })}
        <Input
          {id}
          bind:value={start}
          type="date"
          aria-describedby={describedBy}
          invalid={invalid || invalidOrder}
          required
        />
      {/snippet}
    </Field>
    <Field label={'End date'} required>
      {#snippet children({ id, describedBy, invalid })}
        <Input
          {id}
          bind:value={end}
          type="date"
          aria-describedby={describedBy}
          invalid={invalid || invalidOrder}
          required
        />
      {/snippet}
    </Field>
  </div>
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .date-recipe,
  .date-fields {
    min-inline-size: 0;
  }
  .preset-row {
    display: flex;
    flex-wrap: wrap;
    gap: var(--soya-space-2);
  }
  .date-fields {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--soya-space-4);
  }
  @media (max-width: 32rem) {
    .date-fields {
      grid-template-columns: 1fr;
    }
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},"inline-confirm":{ko:`<script lang="ts">
  import { tick } from 'svelte';
  import { Alert, Button, Card, CodeBlock, EmptyState } from 'soya-ui';

  let confirming = $state(false);
  let removed = $state(false);
  let stateJson = $derived(JSON.stringify({ confirming, removed }, null, 2));
  let container: HTMLElement;

  async function focusAction(name: 'delete' | 'cancel' | 'restore') {
    await tick();
    container.querySelector<HTMLButtonElement>(\`[data-inline-action="\${name}"]\`)?.focus();
  }

  async function askToRemove() {
    confirming = true;
    await focusAction('cancel');
  }

  async function cancelRemove() {
    confirming = false;
    await focusAction('delete');
  }

  async function removeFixture() {
    removed = true;
    confirming = false;
    await focusAction('restore');
  }

  async function restoreFixture() {
    removed = false;
    await focusAction('delete');
  }
<\/script>

<div bind:this={container} class="example-stack inline-confirm-recipe">
  {#if removed}
    <EmptyState
      title={'예제 작업을 제거했습니다'}
      description={'실제 API나 외부 데이터는 변경하지 않았습니다.'}
    >
      {#snippet actions()}<Button
          data-inline-action="restore"
          size="sm"
          variant="secondary"
          onclick={restoreFixture}>{'복원'}</Button
        >{/snippet}
    </EmptyState>
  {:else}
    <Card class="job-row" padding="compact">
      <span><strong>{'검색 색인 검증'}</strong><small>run-1048 · {'로컬 예제 데이터'}</small></span>
      {#if !confirming}
        <Button data-inline-action="delete" size="sm" variant="danger" onclick={askToRemove}
          >{'삭제'}</Button
        >
      {/if}
    </Card>
    {#if confirming}
      <Alert
        tone="warning"
        title={'이 작업을 목록에서 제거할까요?'}
        description={'현재 행의 맥락을 유지한 채 한 번 더 확인합니다.'}
      >
        <div class="confirm-actions" role="group" aria-label={'예제 작업 삭제 확인'}>
          <Button data-inline-action="cancel" size="sm" variant="secondary" onclick={cancelRemove}
            >{'취소'}</Button
          >
          <Button size="sm" variant="danger" onclick={removeFixture}>{'제거 확인'}</Button>
        </div>
      </Alert>
    {/if}
  {/if}
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .inline-confirm-recipe,
  :global(.job-row),
  :global(.job-row > span) {
    min-inline-size: 0;
  }
  :global(.job-row) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--soya-space-4);
  }
  :global(.job-row > span) {
    display: grid;
  }
  :global(.job-row) small {
    color: var(--soya-text-secondary);
  }
  .confirm-actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--soya-space-2);
    margin-block-start: var(--soya-space-3);
  }
  @media (max-width: 28rem) {
    :global(.job-row) {
      align-items: stretch;
      flex-direction: column;
    }
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { tick } from 'svelte';
  import { Alert, Button, Card, CodeBlock, EmptyState } from 'soya-ui';

  let confirming = $state(false);
  let removed = $state(false);
  let stateJson = $derived(JSON.stringify({ confirming, removed }, null, 2));
  let container: HTMLElement;

  async function focusAction(name: 'delete' | 'cancel' | 'restore') {
    await tick();
    container.querySelector<HTMLButtonElement>(\`[data-inline-action="\${name}"]\`)?.focus();
  }

  async function askToRemove() {
    confirming = true;
    await focusAction('cancel');
  }

  async function cancelRemove() {
    confirming = false;
    await focusAction('delete');
  }

  async function removeFixture() {
    removed = true;
    confirming = false;
    await focusAction('restore');
  }

  async function restoreFixture() {
    removed = false;
    await focusAction('delete');
  }
<\/script>

<div bind:this={container} class="example-stack inline-confirm-recipe">
  {#if removed}
    <EmptyState
      title={'Sample job removed'}
      description={'No real API or external data was changed.'}
    >
      {#snippet actions()}<Button
          data-inline-action="restore"
          size="sm"
          variant="secondary"
          onclick={restoreFixture}>{'Restore'}</Button
        >{/snippet}
    </EmptyState>
  {:else}
    <Card class="job-row" padding="compact">
      <span
        ><strong>{'Search index validation'}</strong><small>run-1048 · {'local sample data'}</small
        ></span
      >
      {#if !confirming}
        <Button data-inline-action="delete" size="sm" variant="danger" onclick={askToRemove}
          >{'Delete'}</Button
        >
      {/if}
    </Card>
    {#if confirming}
      <Alert
        tone="warning"
        title={'Remove this job from the list?'}
        description={'Confirm once more while keeping the current row in context.'}
      >
        <div class="confirm-actions" role="group" aria-label={'Confirm sample job deletion'}>
          <Button data-inline-action="cancel" size="sm" variant="secondary" onclick={cancelRemove}
            >{'Cancel'}</Button
          >
          <Button size="sm" variant="danger" onclick={removeFixture}>{'Confirm removal'}</Button>
        </div>
      </Alert>
    {/if}
  {/if}
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .inline-confirm-recipe,
  :global(.job-row),
  :global(.job-row > span) {
    min-inline-size: 0;
  }
  :global(.job-row) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--soya-space-4);
  }
  :global(.job-row > span) {
    display: grid;
  }
  :global(.job-row) small {
    color: var(--soya-text-secondary);
  }
  .confirm-actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--soya-space-2);
    margin-block-start: var(--soya-space-3);
  }
  @media (max-width: 28rem) {
    :global(.job-row) {
      align-items: stretch;
      flex-direction: column;
    }
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},"job-list-detail":{ko:`<script lang="ts">
  import { Badge, Button, Card, CodeBlock, DescriptionList } from 'soya-ui';

  let jobs = $derived([
    {
      id: '1048',
      name: '검색 색인 검증',
      owner: 'Alex',
      status: 'ready',
      statusLabel: '준비됨',
      scope: 'Wiki · Post · Comment',
    },
    {
      id: '1047',
      name: '기관별 권한 스냅샷 비교',
      owner: 'Jamie',
      status: 'running',
      statusLabel: '실행 중',
      scope: '42개 기관',
    },
    {
      id: '1046',
      name: '매우 긴 프로젝트 이름의 문서와 첨부 파일 접근 경로 정합성 확인',
      owner: 'Taylor',
      status: 'queued',
      statusLabel: '대기',
      scope: 'Files · Links',
    },
  ]);
  let selectedId = $state('1048');
  let selected = $derived(jobs.find((job) => job.id === selectedId) ?? jobs[0]);
  let stateJson = $derived(JSON.stringify({ selectedId, status: selected.status }, null, 2));
<\/script>

{#snippet primary()}
  <nav class="job-list" aria-label={'예제 작업'}>
    {#each jobs as job (job.id)}
      <Button
        variant={selectedId === job.id ? 'primary' : 'ghost'}
        aria-pressed={selectedId === job.id}
        onclick={() => (selectedId = job.id)}
      >
        <span><strong>{job.name}</strong><small>run-{job.id} · {job.owner}</small></span>
      </Button>
    {/each}
  </nav>
{/snippet}
{#snippet status()}<Badge tone={selected.status === 'ready' ? 'success' : 'neutral'}
    >{selected.statusLabel}</Badge
  >{/snippet}
{#snippet secondary()}
  <section class="job-detail" aria-live="polite">
    <h3>{selected.name}</h3>
    <DescriptionList
      label={\`\${selected.name} 상세\`}
      columns={1}
      items={[
        { term: '실행 ID', value: \`run-\${selected.id}\` },
        { term: '상태', value: status },
        { term: '담당자', value: selected.owner },
        { term: '범위', value: selected.scope },
      ]}
    />
  </section>
{/snippet}

<div class="example-stack job-detail-recipe">
  <Card class="job-panel" padding="compact" role="region" aria-labelledby="job-list-heading">
    <h3 id="job-list-heading">{'작업 선택'}</h3>
    {@render primary()}
  </Card>
  <Card class="job-panel" padding="compact" role="region" aria-labelledby="job-detail-heading">
    <h3 id="job-detail-heading">{'작업 상세'}</h3>
    {@render secondary()}
  </Card>
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .job-detail-recipe {
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    inline-size: min(100%, 58rem);
  }
  .job-detail-recipe :global(.job-panel) {
    display: grid;
    align-content: start;
    gap: var(--soya-space-3);
    min-inline-size: 0;
  }
  .job-detail-recipe :global(.job-panel > h3) {
    margin: 0;
    font-size: var(--soya-type-body-size);
  }
  .job-list,
  .job-detail,
  .job-list span {
    display: grid;
    min-inline-size: 0;
  }
  .job-list {
    gap: var(--soya-space-2);
  }
  .job-list :global(.soya-button) {
    justify-content: start;
    block-size: auto;
    min-inline-size: 0;
    text-align: start;
    white-space: normal;
  }
  .job-list strong,
  .job-detail h3 {
    overflow-wrap: anywhere;
  }
  .job-list small {
    opacity: 0.78;
  }
  .job-detail {
    gap: var(--soya-space-3);
  }
  .job-detail h3 {
    margin: 0;
  }
  @media (max-width: 40rem) {
    .job-detail-recipe {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { Badge, Button, Card, CodeBlock, DescriptionList } from 'soya-ui';

  let jobs = $derived([
    {
      id: '1048',
      name: 'Search index validation',
      owner: 'Alex',
      status: 'ready',
      statusLabel: 'Ready',
      scope: 'Wiki · Post · Comment',
    },
    {
      id: '1047',
      name: 'Compare organization permission snapshots',
      owner: 'Jamie',
      status: 'running',
      statusLabel: 'Running',
      scope: '42 organizations',
    },
    {
      id: '1046',
      name: 'Validate document and attachment paths for a project with a very long name',
      owner: 'Taylor',
      status: 'queued',
      statusLabel: 'Queued',
      scope: 'Files · Links',
    },
  ]);
  let selectedId = $state('1048');
  let selected = $derived(jobs.find((job) => job.id === selectedId) ?? jobs[0]);
  let stateJson = $derived(JSON.stringify({ selectedId, status: selected.status }, null, 2));
<\/script>

{#snippet primary()}
  <nav class="job-list" aria-label={'Sample jobs'}>
    {#each jobs as job (job.id)}
      <Button
        variant={selectedId === job.id ? 'primary' : 'ghost'}
        aria-pressed={selectedId === job.id}
        onclick={() => (selectedId = job.id)}
      >
        <span><strong>{job.name}</strong><small>run-{job.id} · {job.owner}</small></span>
      </Button>
    {/each}
  </nav>
{/snippet}
{#snippet status()}<Badge tone={selected.status === 'ready' ? 'success' : 'neutral'}
    >{selected.statusLabel}</Badge
  >{/snippet}
{#snippet secondary()}
  <section class="job-detail" aria-live="polite">
    <h3>{selected.name}</h3>
    <DescriptionList
      label={\`\${selected.name} details\`}
      columns={1}
      items={[
        { term: 'Run ID', value: \`run-\${selected.id}\` },
        { term: 'Status', value: status },
        { term: 'Owner', value: selected.owner },
        { term: 'Scope', value: selected.scope },
      ]}
    />
  </section>
{/snippet}

<div class="example-stack job-detail-recipe">
  <Card class="job-panel" padding="compact" role="region" aria-labelledby="job-list-heading">
    <h3 id="job-list-heading">{'Job selection'}</h3>
    {@render primary()}
  </Card>
  <Card class="job-panel" padding="compact" role="region" aria-labelledby="job-detail-heading">
    <h3 id="job-detail-heading">{'Job details'}</h3>
    {@render secondary()}
  </Card>
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .job-detail-recipe {
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    inline-size: min(100%, 58rem);
  }
  .job-detail-recipe :global(.job-panel) {
    display: grid;
    align-content: start;
    gap: var(--soya-space-3);
    min-inline-size: 0;
  }
  .job-detail-recipe :global(.job-panel > h3) {
    margin: 0;
    font-size: var(--soya-type-body-size);
  }
  .job-list,
  .job-detail,
  .job-list span {
    display: grid;
    min-inline-size: 0;
  }
  .job-list {
    gap: var(--soya-space-2);
  }
  .job-list :global(.soya-button) {
    justify-content: start;
    block-size: auto;
    min-inline-size: 0;
    text-align: start;
    white-space: normal;
  }
  .job-list strong,
  .job-detail h3 {
    overflow-wrap: anywhere;
  }
  .job-list small {
    opacity: 0.78;
  }
  .job-detail {
    gap: var(--soya-space-3);
  }
  .job-detail h3 {
    margin: 0;
  }
  @media (max-width: 40rem) {
    .job-detail-recipe {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},"load-more":{ko:`<script lang="ts">
  import { onDestroy } from 'svelte';
  import { Badge, Button, Card, CodeBlock, EmptyState } from 'soya-ui';

  let jobs = $derived([
    '검색 색인 검증',
    '기관별 권한 스냅샷 비교',
    '통합 검색 재현',
    'Wiki 문서 샘플링',
    '댓글 관계 점검',
    '파일 접근 경로 확인',
    '긴 이름의 엔터프라이즈 프로젝트 검색 결과 정합성 확인',
  ]);
  let visibleCount = $state(3);
  let loading = $state(false);
  let timer: ReturnType<typeof setTimeout> | undefined;
  let visibleJobs = $derived(jobs.slice(0, visibleCount));
  let cursor = $derived(visibleCount < jobs.length ? \`cursor-\${visibleCount}\` : undefined);
  let stateJson = $derived(
    JSON.stringify({ visibleCount, loading, cursor: cursor ?? null }, null, 2),
  );

  function loadMore() {
    if (loading || !cursor) return;
    loading = true;
    timer = setTimeout(() => {
      visibleCount = Math.min(jobs.length, visibleCount + 2);
      loading = false;
    }, 500);
  }

  function reset() {
    if (timer) clearTimeout(timer);
    visibleCount = 3;
    loading = false;
  }

  onDestroy(() => {
    if (timer) clearTimeout(timer);
  });
<\/script>

<div class="example-stack load-more-recipe">
  <ul aria-label={'예제 작업 결과'}>
    {#each visibleJobs as job, index (\`\${index}-\${job}\`)}
      <li>
        <Card padding="compact"><span>{job}</span><Badge tone="neutral">#{index + 1}</Badge></Card>
      </li>
    {/each}
  </ul>
  {#if cursor}
    <Button {loading} disabled={loading} onclick={loadMore}>
      {loading ? '다음 결과를 불러오는 중' : '결과 더 보기'}
    </Button>
  {:else}
    <EmptyState
      title={'모든 결과를 불러왔습니다'}
      description={'다음 페이지를 가리키는 값이 없으면 추가 요청을 보내지 않습니다.'}
    >
      {#snippet actions()}<Button size="sm" variant="secondary" onclick={reset}
          >{'예제 초기화'}</Button
        >{/snippet}
    </EmptyState>
  {/if}
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .load-more-recipe,
  .load-more-recipe ul,
  .load-more-recipe li {
    min-inline-size: 0;
  }
  .load-more-recipe ul {
    display: grid;
    gap: var(--soya-space-2);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .load-more-recipe li :global(.soya-card) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--soya-space-3);
  }
  .load-more-recipe span {
    min-inline-size: 0;
    overflow-wrap: anywhere;
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { onDestroy } from 'svelte';
  import { Badge, Button, Card, CodeBlock, EmptyState } from 'soya-ui';

  let jobs = $derived([
    'Search index validation',
    'Compare organization permission snapshots',
    'Reproduce unified search',
    'Sample wiki documents',
    'Check comment relationships',
    'Verify file access paths',
    'Validate search results for an enterprise project with a long name',
  ]);
  let visibleCount = $state(3);
  let loading = $state(false);
  let timer: ReturnType<typeof setTimeout> | undefined;
  let visibleJobs = $derived(jobs.slice(0, visibleCount));
  let cursor = $derived(visibleCount < jobs.length ? \`cursor-\${visibleCount}\` : undefined);
  let stateJson = $derived(
    JSON.stringify({ visibleCount, loading, cursor: cursor ?? null }, null, 2),
  );

  function loadMore() {
    if (loading || !cursor) return;
    loading = true;
    timer = setTimeout(() => {
      visibleCount = Math.min(jobs.length, visibleCount + 2);
      loading = false;
    }, 500);
  }

  function reset() {
    if (timer) clearTimeout(timer);
    visibleCount = 3;
    loading = false;
  }

  onDestroy(() => {
    if (timer) clearTimeout(timer);
  });
<\/script>

<div class="example-stack load-more-recipe">
  <ul aria-label={'Sample job results'}>
    {#each visibleJobs as job, index (\`\${index}-\${job}\`)}
      <li>
        <Card padding="compact"><span>{job}</span><Badge tone="neutral">#{index + 1}</Badge></Card>
      </li>
    {/each}
  </ul>
  {#if cursor}
    <Button {loading} disabled={loading} onclick={loadMore}>
      {loading ? 'Loading more results' : 'Load more results'}
    </Button>
  {:else}
    <EmptyState
      title={'All results loaded'}
      description={'No additional request is sent without a cursor.'}
    >
      {#snippet actions()}<Button size="sm" variant="secondary" onclick={reset}
          >{'Reset example'}</Button
        >{/snippet}
    </EmptyState>
  {/if}
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .load-more-recipe,
  .load-more-recipe ul,
  .load-more-recipe li {
    min-inline-size: 0;
  }
  .load-more-recipe ul {
    display: grid;
    gap: var(--soya-space-2);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .load-more-recipe li :global(.soya-card) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--soya-space-3);
  }
  .load-more-recipe span {
    min-inline-size: 0;
    overflow-wrap: anywhere;
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},"log-panel":{ko:`<script lang="ts">
  import { Button, Checkbox, CodeBlock } from 'soya-ui';
  import type { CodeTokenLine } from 'soya-ui';

  const allLines = [
    '14:32:08 INFO  fixture run-1048 started',
    '14:32:09 INFO  loaded 1,240 searchable records',
    '14:32:10 WARN  institution alpha returned a delayed snapshot',
    '14:32:11 INFO  permission comparison completed',
    '14:32:12 ERROR sample document path was not found',
    '14:32:13 INFO  fixture run finished with 1 warning and 1 sampled error',
  ];
  let wrap = $state(false);
  let errorsOnly = $state(false);
  let code = $derived(allLines.filter((line) => !errorsOnly || line.includes('ERROR')).join('\\n'));
  let stateJson = $derived(
    JSON.stringify({ wrap, errorsOnly, lineCount: code.split('\\n').length }, null, 2),
  );
  let highlightedLines = $state<CodeTokenLine[] | undefined>(undefined);

  $effect(() => {
    const source = code;
    let current = true;
    void import('soya-ui/code-block/shiki')
      .then(async ({ highlightCode }) => {
        const lines = await highlightCode(source, 'bash');
        if (current) highlightedLines = lines;
      })
      .catch(() => {
        if (current) highlightedLines = undefined;
      });
    return () => {
      current = false;
    };
  });
<\/script>

<div class="example-stack log-panel-recipe">
  <div class="example-controls">
    <Checkbox bind:checked={wrap}>{'긴 로그 줄바꿈'}</Checkbox>
    <Button size="sm" variant="secondary" onclick={() => (errorsOnly = !errorsOnly)}>
      {errorsOnly ? '전체 로그 보기' : '오류만 보기'}
    </Button>
  </div>
  <CodeBlock
    {code}
    language="bash"
    label={errorsOnly ? '오류 로그' : '실행 로그'}
    {wrap}
    lineNumbers
    copyLabel={'표시한 로그 복사'}
    copiedLabel={'로그 복사됨'}
    copyErrorLabel={'로그를 복사할 수 없음'}
    {highlightedLines}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style>
  .log-panel-recipe {
    inline-size: min(100%, 48rem);
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }

  .example-controls {
    display: flex;
    align-items: flex-end;
    flex-wrap: wrap;
    gap: var(--soya-space-3);
    padding: var(--soya-space-3);
    border: 1px solid var(--soya-border);
    border-radius: var(--soya-radius-md);
    background: var(--soya-surface);
  }
  .example-controls > :global(*) {
    min-inline-size: 0;
    max-inline-size: 100%;
  }
  .example-controls :global(.soya-check) {
    align-items: center;
    min-block-size: var(--soya-control-height);
  }
</style>
`,en:`<script lang="ts">
  import { Button, Checkbox, CodeBlock } from 'soya-ui';
  import type { CodeTokenLine } from 'soya-ui';

  const allLines = [
    '14:32:08 INFO  fixture run-1048 started',
    '14:32:09 INFO  loaded 1,240 searchable records',
    '14:32:10 WARN  institution alpha returned a delayed snapshot',
    '14:32:11 INFO  permission comparison completed',
    '14:32:12 ERROR sample document path was not found',
    '14:32:13 INFO  fixture run finished with 1 warning and 1 sampled error',
  ];
  let wrap = $state(false);
  let errorsOnly = $state(false);
  let code = $derived(allLines.filter((line) => !errorsOnly || line.includes('ERROR')).join('\\n'));
  let stateJson = $derived(
    JSON.stringify({ wrap, errorsOnly, lineCount: code.split('\\n').length }, null, 2),
  );
  let highlightedLines = $state<CodeTokenLine[] | undefined>(undefined);

  $effect(() => {
    const source = code;
    let current = true;
    void import('soya-ui/code-block/shiki')
      .then(async ({ highlightCode }) => {
        const lines = await highlightCode(source, 'bash');
        if (current) highlightedLines = lines;
      })
      .catch(() => {
        if (current) highlightedLines = undefined;
      });
    return () => {
      current = false;
    };
  });
<\/script>

<div class="example-stack log-panel-recipe">
  <div class="example-controls">
    <Checkbox bind:checked={wrap}>{'Wrap long logs'}</Checkbox>
    <Button size="sm" variant="secondary" onclick={() => (errorsOnly = !errorsOnly)}>
      {errorsOnly ? 'Show all logs' : 'Show errors only'}
    </Button>
  </div>
  <CodeBlock
    {code}
    language="bash"
    label={errorsOnly ? 'Error log' : 'Execution log'}
    {wrap}
    lineNumbers
    copyLabel={'Copy displayed log'}
    copiedLabel={'Log copied'}
    copyErrorLabel={'Unable to copy log'}
    {highlightedLines}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style>
  .log-panel-recipe {
    inline-size: min(100%, 48rem);
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }

  .example-controls {
    display: flex;
    align-items: flex-end;
    flex-wrap: wrap;
    gap: var(--soya-space-3);
    padding: var(--soya-space-3);
    border: 1px solid var(--soya-border);
    border-radius: var(--soya-radius-md);
    background: var(--soya-surface);
  }
  .example-controls > :global(*) {
    min-inline-size: 0;
    max-inline-size: 100%;
  }
  .example-controls :global(.soya-check) {
    align-items: center;
    min-block-size: var(--soya-control-height);
  }
</style>
`}},re=i(`<div class="example-feedback-layout"><div class="example-preview-main"><div class="example-stack date-recipe svelte-15m1zzk"><div class="preset-row svelte-15m1zzk" role="group"><!> <!></div> <div class="date-fields svelte-15m1zzk"><!> <!></div></div></div> <div class="example-feedback"><!></div></div>`);function ie(i,a){A(a,!0);let c=f(a,`locale`,3,`ko`);function l(e,t){return c()===`en`?t:e}let u=g(()=>[{id:`week`,label:l(`최근 7일`,`Last 7 days`),start:`2026-09-17`,end:`2026-09-23`},{id:`month`,label:l(`최근 30일`,`Last 30 days`),start:`2026-08-25`,end:`2026-09-23`},{id:`current-month`,label:l(`이번 달`,`This month`),start:`2026-09-01`,end:`2026-09-23`}]),d=`2026-09-23`,_={start:`2026-09-17`,end:d},v=w(b(_.start)),x=w(b(_.end)),S=g(()=>!!(T(v)&&T(x)&&T(v)>T(x))),E=g(()=>T(u).find(e=>e.start===T(v)&&e.end===T(x))?.id??`custom`),D=g(()=>JSON.stringify({start:T(v),end:T(x),activePreset:T(E),invalidOrder:T(S),referenceDate:d},null,2));function k(e){m(v,e.start,!0),m(x,e.end,!0)}function j(){m(v,_.start,!0),m(x,_.end,!0)}var M=re(),P=C(M),L=C(P),R=C(L),z=C(R);s(z,17,()=>T(u),e=>e.id,(n,i)=>{{let a=g(()=>T(E)===T(i).id?`primary`:`secondary`),s=g(()=>T(E)===T(i).id);N(n,{size:`sm`,get variant(){return T(a)},get"aria-pressed"(){return T(s)},onclick:()=>k(T(i)),children:(n,a)=>{e();var s=t();O(()=>o(s,T(i).label)),r(n,s)},$$slots:{default:!0}})}});var B=p(z,2);N(B,{size:`sm`,variant:`ghost`,onclick:j,children:(n,i)=>{e();var a=t();O(e=>o(a,e),[()=>l(`기간 초기화`,`Reset range`)]),r(n,a)},$$slots:{default:!0}}),y(R);var V=p(R,2),H=C(V);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;{let t=g(()=>i()||T(S));F(e,{get id(){return n()},type:`date`,get"aria-describedby"(){return r()},get invalid(){return T(t)},required:!0,get value(){return T(v)},set value(e){m(v,e,!0)}})}},t=g(()=>l(`시작일`,`Start date`)),n=g(()=>T(S)?l(`시작일은 종료일보다 늦을 수 없습니다.`,`Start date cannot be later than end date.`):void 0);I(H,{get label(){return T(t)},required:!0,get error(){return T(n)},children:e,$$slots:{default:!0}})}var U=p(H,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;{let t=g(()=>i()||T(S));F(e,{get id(){return n()},type:`date`,get"aria-describedby"(){return r()},get invalid(){return T(t)},required:!0,get value(){return T(x)},set value(e){m(x,e,!0)}})}},t=g(()=>l(`종료일`,`End date`));I(U,{get label(){return T(t)},required:!0,children:e,$$slots:{default:!0}})}y(V),y(L),y(P);var W=p(P,2),G=C(W);{let e=g(()=>l(`현재 상태`,`Current state`));q(G,{get code(){return T(D)},language:`json`,get label(){return T(e)},copy:!1})}y(W),y(M),O(e=>h(R,`aria-label`,e),[()=>l(`기간 프리셋`,`Date range presets`)]),r(i,M),n()}var ae=i(`<div class="example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`);function oe(i,s){A(s,!0);let c=f(s,`locale`,3,`ko`);function l(e,t){return c()===`en`?t:e}let u=w(!1),d=w(b(new Date(2026,8,24))),h=g(()=>T(d)instanceof Date?new Intl.DateTimeFormat(l(`ko-KR`,`en-US`),{year:`numeric`,month:`long`,day:`numeric`}).format(T(d)):l(`날짜를 선택하세요`,`Choose a date`)),_=g(()=>JSON.stringify({open:T(u),selectedDate:T(h)},null,2));var v=ae(),x=C(v),S=C(x);H(S,{align:`start`,get open(){return T(u)},set open(e){m(u,e,!0)},trigger:(n,i=a)=>{{let a=g(()=>l(`날짜 선택`,`Choose date`));N(n,E(i,{variant:`secondary`,get"aria-label"(){return T(a)},children:(n,i)=>{e();var a=t();O(()=>o(a,T(h))),r(n,a)},$$slots:{default:!0}}))}},children:(e,t)=>{{let t=g(()=>l(`ko-KR`,`en-US`)),n=g(()=>l(`예약 날짜`,`Reservation date`)),r=g(()=>l(`이전 달`,`Previous month`)),i=g(()=>l(`다음 달`,`Next month`));W(e,{mode:`single`,get locale(){return T(t)},get label(){return T(n)},get previousMonthLabel(){return T(r)},get nextMonthLabel(){return T(i)},onvaluechange:e=>{e instanceof Date&&m(u,!1)},get value(){return T(d)},set value(e){m(d,e,!0)}})}},$$slots:{trigger:!0,default:!0}}),y(x);var D=p(x,2),k=C(D);{let e=g(()=>l(`현재 상태`,`Current state`));q(k,{get code(){return T(_)},language:`json`,get label(){return T(e)},copy:!1})}y(D),y(v),r(i,v),n()}var se=i(`<span><strong> </strong><small class="svelte-1hhllpw"> </small></span> <!>`,1),ce=i(`<div class="confirm-actions svelte-1hhllpw" role="group"><!> <!></div>`),le=i(`<!> <!>`,1),ue=i(`<div class="example-feedback-layout"><div class="example-preview-main"><div class="example-stack inline-confirm-recipe svelte-1hhllpw"><!></div></div> <div class="example-feedback"><!></div></div>`);function de(i,a){A(a,!0);let s=f(a,`locale`,3,`ko`);function c(e,t){return s()===`en`?t:e}let l=w(!1),u=w(!1),_=g(()=>JSON.stringify({confirming:T(l),removed:T(u)},null,2)),b;async function x(e){await d(),b.querySelector(`[data-inline-action="${e}"]`)?.focus()}async function S(){m(l,!0),await x(`cancel`)}async function E(){m(l,!1),await x(`delete`)}async function j(){m(u,!0),m(l,!1),await x(`restore`)}async function M(){m(u,!1),await x(`delete`)}var P=ue(),F=C(P),I=C(F),L=C(I),R=n=>{{let i=n=>{N(n,{"data-inline-action":`restore`,size:`sm`,variant:`secondary`,onclick:M,children:(n,i)=>{e();var a=t();O(e=>o(a,e),[()=>c(`복원`,`Restore`)]),r(n,a)},$$slots:{default:!0}})},a=g(()=>c(`예제 작업을 제거했습니다`,`Sample job removed`)),s=g(()=>c(`실제 API나 외부 데이터는 변경하지 않았습니다.`,`No real API or external data was changed.`));V(n,{get title(){return T(a)},get description(){return T(s)},actions:i,$$slots:{actions:!0}})}},H=n=>{var i=le(),a=D(i);z(a,{class:`job-row`,padding:`compact`,children:(n,i)=>{var a=se(),s=D(a),u=C(s),d=C(u,!0);y(u);var f=p(u),m=C(f);y(f),y(s);var h=p(s,2),g=n=>{N(n,{"data-inline-action":`delete`,size:`sm`,variant:`danger`,onclick:S,children:(n,i)=>{e();var a=t();O(e=>o(a,e),[()=>c(`삭제`,`Delete`)]),r(n,a)},$$slots:{default:!0}})};v(h,e=>{T(l)||e(g)}),O((e,t)=>{o(d,e),o(m,`run-1048 · ${t??``}`)},[()=>c(`검색 색인 검증`,`Search index validation`),()=>c(`로컬 예제 데이터`,`local sample data`)]),r(n,a)},$$slots:{default:!0}});var s=p(a,2),u=n=>{{let i=g(()=>c(`이 작업을 목록에서 제거할까요?`,`Remove this job from the list?`)),a=g(()=>c(`현재 행의 맥락을 유지한 채 한 번 더 확인합니다.`,`Confirm once more while keeping the current row in context.`));B(n,{tone:`warning`,get title(){return T(i)},get description(){return T(a)},children:(n,i)=>{var a=ce(),s=C(a);N(s,{"data-inline-action":`cancel`,size:`sm`,variant:`secondary`,onclick:E,children:(n,i)=>{e();var a=t();O(e=>o(a,e),[()=>c(`취소`,`Cancel`)]),r(n,a)},$$slots:{default:!0}});var l=p(s,2);N(l,{size:`sm`,variant:`danger`,onclick:j,children:(n,i)=>{e();var a=t();O(e=>o(a,e),[()=>c(`제거 확인`,`Confirm removal`)]),r(n,a)},$$slots:{default:!0}}),y(a),O(e=>h(a,`aria-label`,e),[()=>c(`예제 작업 삭제 확인`,`Confirm sample job deletion`)]),r(n,a)},$$slots:{default:!0}})}};v(s,e=>{T(l)&&e(u)}),r(n,i)};v(L,e=>{T(u)?e(R):e(H,-1)}),y(I),k(I,e=>b=e,()=>b),y(F);var U=p(F,2),W=C(U);{let e=g(()=>c(`현재 상태`,`Current state`));q(W,{get code(){return T(_)},language:`json`,get label(){return T(e)},copy:!1})}y(U),y(P),r(i,P),n()}var fe=i(`<span class="svelte-jpfj1b"><strong class="svelte-jpfj1b"> </strong><small class="svelte-jpfj1b"> </small></span>`),pe=i(`<nav class="job-list svelte-jpfj1b"></nav>`),me=i(`<section class="job-detail svelte-jpfj1b" aria-live="polite"><h3 class="svelte-jpfj1b"> </h3> <!></section>`),he=i(`<h3 id="job-list-heading"> </h3> <!>`,1),ge=i(`<h3 id="job-detail-heading"> </h3> <!>`,1),_e=i(`<div class="example-feedback-layout"><div class="example-preview-main"><div class="example-stack job-detail-recipe svelte-jpfj1b"><!> <!></div></div> <div class="example-feedback"><!></div></div>`);function ve(n,i){let a=e=>{var t=pe();s(t,21,()=>T(_),e=>e.id,(e,t)=>{{let n=g(()=>T(v)===T(t).id?`primary`:`ghost`),i=g(()=>T(v)===T(t).id);N(e,{get variant(){return T(n)},get"aria-pressed"(){return T(i)},onclick:()=>m(v,T(t).id,!0),children:(e,n)=>{var i=fe(),a=C(i),s=C(a,!0);y(a);var c=p(a),l=C(c);y(c),y(i),O(()=>{o(s,T(t).name),o(l,`run-${T(t).id??``} · ${T(t).owner??``}`)}),r(e,i)},$$slots:{default:!0}})}}),y(t),O(e=>h(t,`aria-label`,e),[()=>d(`예제 작업`,`Sample jobs`)]),r(e,t)},c=n=>{{let i=g(()=>T(b).status===`ready`?`success`:`neutral`);R(n,{get tone(){return T(i)},children:(n,i)=>{e();var a=t();O(()=>o(a,T(b).statusLabel)),r(n,a)},$$slots:{default:!0}})}},l=e=>{var t=me(),n=C(t),i=C(n,!0);y(n);var a=p(n,2);{let e=g(()=>d(`${T(b).name} 상세`,`${T(b).name} details`)),t=g(()=>[{term:d(`실행 ID`,`Run ID`),value:`run-${T(b).id}`},{term:d(`상태`,`Status`),value:c},{term:d(`담당자`,`Owner`),value:T(b).owner},{term:d(`범위`,`Scope`),value:T(b).scope}]);U(a,{get label(){return T(e)},columns:1,get items(){return T(t)}})}y(t),O(()=>o(i,T(b).name)),r(e,t)},u=f(i,`locale`,3,`ko`);function d(e,t){return u()===`en`?t:e}let _=g(()=>[{id:`1048`,name:d(`검색 색인 검증`,`Search index validation`),owner:`Alex`,status:`ready`,statusLabel:d(`준비됨`,`Ready`),scope:`Wiki · Post · Comment`},{id:`1047`,name:d(`기관별 권한 스냅샷 비교`,`Compare organization permission snapshots`),owner:`Jamie`,status:`running`,statusLabel:d(`실행 중`,`Running`),scope:d(`42개 기관`,`42 organizations`)},{id:`1046`,name:d(`매우 긴 프로젝트 이름의 문서와 첨부 파일 접근 경로 정합성 확인`,`Validate document and attachment paths for a project with a very long name`),owner:`Taylor`,status:`queued`,statusLabel:d(`대기`,`Queued`),scope:`Files · Links`}]),v=w(`1048`),b=g(()=>T(_).find(e=>e.id===T(v))??T(_)[0]),x=g(()=>JSON.stringify({selectedId:T(v),status:T(b).status},null,2));var S=_e(),E=C(S),k=C(E),A=C(k);z(A,{class:`job-panel`,padding:`compact`,role:`region`,"aria-labelledby":`job-list-heading`,children:(e,t)=>{var n=he(),i=D(n),s=C(i,!0);y(i);var c=p(i,2);a(c),O(e=>o(s,e),[()=>d(`작업 선택`,`Job selection`)]),r(e,n)},$$slots:{default:!0}});var j=p(A,2);z(j,{class:`job-panel`,padding:`compact`,role:`region`,"aria-labelledby":`job-detail-heading`,children:(e,t)=>{var n=ge(),i=D(n),a=C(i,!0);y(i);var s=p(i,2);l(s),O(e=>o(a,e),[()=>d(`작업 상세`,`Job details`)]),r(e,n)},$$slots:{default:!0}}),y(k),y(E);var M=p(E,2),P=C(M);{let e=g(()=>d(`현재 상태`,`Current state`));q(P,{get code(){return T(x)},language:`json`,get label(){return T(e)},copy:!1})}y(M),y(S),r(n,S)}var ye=i(`<span class="svelte-gqhmp4"> </span><!>`,1),be=i(`<li class="svelte-gqhmp4"><!></li>`),xe=i(`<div class="example-feedback-layout"><div class="example-preview-main"><div class="example-stack load-more-recipe svelte-gqhmp4"><ul class="svelte-gqhmp4"></ul> <!></div></div> <div class="example-feedback"><!></div></div>`);function $(i,a){A(a,!0);let c=f(a,`locale`,3,`ko`);function l(e,t){return c()===`en`?t:e}let u=g(()=>[l(`검색 색인 검증`,`Search index validation`),l(`기관별 권한 스냅샷 비교`,`Compare organization permission snapshots`),l(`통합 검색 재현`,`Reproduce unified search`),l(`Wiki 문서 샘플링`,`Sample wiki documents`),l(`댓글 관계 점검`,`Check comment relationships`),l(`파일 접근 경로 확인`,`Verify file access paths`),l(`긴 이름의 엔터프라이즈 프로젝트 검색 결과 정합성 확인`,`Validate search results for an enterprise project with a long name`)]),d=w(3),_=w(!1),b,S=g(()=>T(u).slice(0,T(d))),E=g(()=>T(d)<T(u).length?`cursor-${T(d)}`:void 0),k=g(()=>JSON.stringify({visibleCount:T(d),loading:T(_),cursor:T(E)??null},null,2));function j(){!T(_)&&T(E)&&(m(_,!0),b=setTimeout(()=>{m(d,Math.min(T(u).length,T(d)+2),!0),m(_,!1)},500))}function M(){b&&clearTimeout(b),m(d,3),m(_,!1)}x(()=>{b&&clearTimeout(b)});var P=xe(),F=C(P),I=C(F),L=C(I);s(L,23,()=>T(S),(e,t)=>`${t}-${e}`,(n,i,a)=>{var s=be(),c=C(s);z(c,{padding:`compact`,children:(n,s)=>{var c=ye(),l=D(c),u=C(l,!0);y(l);var d=p(l);R(d,{tone:`neutral`,children:(n,i)=>{e();var s=t();O(()=>o(s,`#${T(a)+1}`)),r(n,s)},$$slots:{default:!0}}),O(()=>o(u,T(i))),r(n,c)},$$slots:{default:!0}}),y(s),r(n,s)}),y(L);var B=p(L,2),H=n=>{N(n,{get loading(){return T(_)},get disabled(){return T(_)},onclick:j,children:(n,i)=>{e();var a=t();O(e=>o(a,e),[()=>T(_)?l(`다음 결과를 불러오는 중`,`Loading more results`):l(`결과 더 보기`,`Load more results`)]),r(n,a)},$$slots:{default:!0}})},U=n=>{{let i=n=>{N(n,{size:`sm`,variant:`secondary`,onclick:M,children:(n,i)=>{e();var a=t();O(e=>o(a,e),[()=>l(`예제 초기화`,`Reset example`)]),r(n,a)},$$slots:{default:!0}})},a=g(()=>l(`모든 결과를 불러왔습니다`,`All results loaded`)),s=g(()=>l(`다음 페이지를 가리키는 값이 없으면 추가 요청을 보내지 않습니다.`,`No additional request is sent without a cursor.`));V(n,{get title(){return T(a)},get description(){return T(s)},actions:i,$$slots:{actions:!0}})}};v(B,e=>{T(E)?e(H):e(U,-1)}),y(I),y(F);var W=p(F,2),G=C(W);{let e=g(()=>l(`현재 상태`,`Current state`));q(G,{get code(){return T(k)},language:`json`,get label(){return T(e)},copy:!1})}y(W),y(P),O(e=>h(L,`aria-label`,e),[()=>l(`예제 작업 결과`,`Sample job results`)]),r(i,P),n()}var Se=i(`<div class="example-feedback-layout"><div class="example-preview-main"><div class="example-stack log-panel-recipe svelte-nvrv2l"><div class="example-controls"><!> <!></div> <!></div></div> <div class="example-feedback"><!></div></div>`);function Ce(i,a){A(a,!0);let s=f(a,`locale`,3,`ko`);function c(e,t){return s()===`en`?t:e}let l=[`14:32:08 INFO  fixture run-1048 started`,`14:32:09 INFO  loaded 1,240 searchable records`,`14:32:10 WARN  institution alpha returned a delayed snapshot`,`14:32:11 INFO  permission comparison completed`,`14:32:12 ERROR sample document path was not found`,`14:32:13 INFO  fixture run finished with 1 warning and 1 sampled error`],u=w(!1),d=w(!1),h=g(()=>l.filter(e=>!T(d)||e.includes(`ERROR`)).join(`
`)),_=g(()=>JSON.stringify({wrap:T(u),errorsOnly:T(d),lineCount:T(h).split(`
`).length},null,2)),v=w(void 0);S(()=>{let e=T(h),t=!0;return M(async()=>{let{highlightCode:e}=await import(`../chunks/CfZntF_6.js`);return{highlightCode:e}},__vite__mapDeps([0,1]),import.meta.url).then(async({highlightCode:n})=>{let r=await n(e,`bash`);t&&m(v,r,!0)}).catch(()=>{t&&m(v,void 0)}),()=>{t=!1}});var b=Se(),x=C(b),E=C(x),D=C(E),k=C(D);L(k,{get checked(){return T(u)},set checked(e){m(u,e,!0)},children:(n,i)=>{e();var a=t();O(e=>o(a,e),[()=>c(`긴 로그 줄바꿈`,`Wrap long logs`)]),r(n,a)},$$slots:{default:!0}});var j=p(k,2);N(j,{size:`sm`,variant:`secondary`,onclick:()=>m(d,!T(d)),children:(n,i)=>{e();var a=t();O(e=>o(a,e),[()=>T(d)?c(`전체 로그 보기`,`Show all logs`):c(`오류만 보기`,`Show errors only`)]),r(n,a)},$$slots:{default:!0}}),y(D);var P=p(D,2);{let e=g(()=>T(d)?c(`오류 로그`,`Error log`):c(`실행 로그`,`Execution log`)),t=g(()=>c(`표시한 로그 복사`,`Copy displayed log`)),n=g(()=>c(`로그 복사됨`,`Log copied`)),r=g(()=>c(`로그를 복사할 수 없음`,`Unable to copy log`));q(P,{get code(){return T(h)},language:`bash`,get label(){return T(e)},get wrap(){return T(u)},lineNumbers:!0,get copyLabel(){return T(t)},get copiedLabel(){return T(n)},get copyErrorLabel(){return T(r)},get highlightedLines(){return T(v)}})}y(E),y(x);var F=p(x,2),I=C(F);{let e=g(()=>c(`현재 상태`,`Current state`));q(I,{get code(){return T(_)},language:`json`,get label(){return T(e)},copy:!1})}y(F),y(b),r(i,b),n()}var we={"date-picker":{component:oe,source:Q[`date-picker`]},"date-range-filter":{component:ie,source:Q[`date-range-filter`]},"inline-confirm":{component:de,source:Q[`inline-confirm`]},"job-list-detail":{component:ve,source:Q[`job-list-detail`]},"load-more":{component:$,source:Q[`load-more`]},"log-panel":{component:Ce,source:Q[`log-panel`]}},Te=i(`<meta name="description"/>`),Ee=i(`<li class="svelte-1jxnhfq"> </li>`),De=i(`<section id="example" class="doc-section svelte-1jxnhfq"><h2 class="svelte-1jxnhfq"> </h2> <p class="section-copy"> </p> <!></section> <section id="guidance" class="doc-section docs-prose svelte-1jxnhfq"><h2 class="svelte-1jxnhfq"> </h2> <p class="svelte-1jxnhfq"> </p></section> <section id="composition" class="doc-section docs-prose svelte-1jxnhfq"><h2 class="svelte-1jxnhfq"> </h2> <ul class="svelte-1jxnhfq"></ul></section>`,1);function Oe(e,t){A(t,!0);let i=P(),a=g(()=>K.find(e=>e.slug===t.data.slug)),c=g(()=>G(T(a),i.locale)),d=g(()=>we[t.data.slug]),f=[{id:`example`,ko:`실행 예제`,en:`Live example`},{id:`guidance`,ko:`적용 기준`,en:`Guidance`},{id:`composition`,ko:`구성 방식`,en:`Composition`}],m=g(()=>[{label:i.t(`가이드`,`Guides`)},{label:i.t(`패턴`,`Patterns`),href:`/patterns`},{label:T(c).title,current:!0}]);u(`1jxnhfq`,e=>{var t=Te();O(()=>h(t,`content`,T(c).description)),l(()=>{_.title=`${T(c).title??``} — Soya UI`}),r(e,t)}),ne(e,{get title(){return T(c).title},get description(){return T(c).description},get toc(){return f},get breadcrumbs(){return T(m)},children:(e,t)=>{var n=De(),a=D(n),l=C(a),u=C(l,!0);y(l);var f=p(l,2),m=C(f,!0);y(f);var h=p(f,2);J(h,{get component(){return T(d).component},get source(){return T(d).source},get name(){return T(c).title},get locale(){return i.locale}}),y(a);var g=p(a,2),_=C(g),v=C(_,!0);y(_);var b=p(_,2),x=C(b,!0);y(b),y(g);var S=p(g,2),w=C(S),E=C(w,!0);y(w);var k=p(w,2);s(k,20,()=>T(c).options,e=>e,(e,t)=>{var n=Ee(),i=C(n,!0);y(n),O(()=>o(i,t)),r(e,n)}),y(k),y(S),O((e,t,n,r)=>{o(u,e),o(m,t),o(v,n),o(x,T(c).useWhen),o(E,r)},[()=>i.t(`실행 예제`,`Live example`),()=>i.t(`동작하는 조합을 확인하고, 선택한 언어의 예제 코드를 복사해 사용하세요.`,`Review the working composition and copy the example code in your selected language.`),()=>i.t(`적용 기준`,`Use when`),()=>i.t(`구성 방식`,`Composition choices`)]),r(e,n)},$$slots:{default:!0}}),n()}export{Oe as component,Y as universal};