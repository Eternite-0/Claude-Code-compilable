import React, { useState } from 'react';
import { Box, Text, useInput, useApp } from '../ink.js';

type Props = {
  model?: string | null;
};

export function FallbackREPL({ model }: Props) {
  const { exit } = useApp();
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState<string | null>(null);

  useInput((value, key) => {
    if (key.escape || (key.ctrl && value === 'c')) {
      exit();
      return;
    }

    if (key.return) {
      setSubmitted(input.trim() || '(empty)');
      setInput('');
      return;
    }

    if (key.backspace || key.delete) {
      setInput(current => current.slice(0, -1));
      return;
    }

    if (!key.ctrl && !key.meta && value) {
      setInput(current => current + value);
    }
  });

  return (
    <Box flexDirection="column" padding={1}>
      <Text bold>Claude Code Source Fallback UI</Text>
      <Text>
        Full REPL import is hanging on this Windows source build, so a minimal
        interactive screen is shown instead.
      </Text>
      <Text>Model: {model ?? 'unknown'}</Text>
      <Text>Type to verify terminal input works. Press Enter to submit. Esc exits.</Text>
      <Text>{'>'} {input || ' '}</Text>
      {submitted ? <Text>Last submit: {submitted}</Text> : null}
    </Box>
  );
}
