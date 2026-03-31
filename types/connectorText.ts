type ConnectorTextBlock = {
  type?: unknown;
  text?: unknown;
};

export function isConnectorTextBlock(
  value: unknown,
): value is ConnectorTextBlock {
  if (!value || typeof value !== 'object') return false;
  const block = value as Record<string, unknown>;
  return block.type === 'connector_text' && typeof block.text === 'string';
}
