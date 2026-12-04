export const serializeBigInt = (value: { id: bigint }) => ({
  ...value,
  id: value.id.toString(),
});
