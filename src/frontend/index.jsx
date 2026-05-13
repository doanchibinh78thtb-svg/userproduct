import React from 'react';
import ForgeReconciler, { 
  Text, 
  Table, 
  Head, 
  Row, 
  Cell, 
  Body, 
  Box, 
  Heading, 
  Spinner,
  useProductContext 
} from '@forge/react';

const App = () => {
  const context = useProductContext();

  // Xử lý async loading: khi context chưa load → Spinner
  if (!context) {
    return (
      <Box xcss={{ display: 'flex', justifyContent: 'center', padding: 'space.400' }}>
        <Spinner size="large" label="Loading context..." />
      </Box>
    );
  }

  // Khi đã load → hiển thị bảng debug info
  const { accountId, cloudId, localId, locale, timezone, extension } = context;

  const debugData = [
    { label: 'Account ID', value: accountId },
    { label: 'Cloud ID', value: cloudId },
    { label: 'Locale', value: locale },
    { label: 'Timezone', value: timezone },
    { label: 'Issue Key', value: extension?.issue?.key },
    { label: 'Project Key', value: extension?.project?.key },
  ];

  return (
    <Box padding="space.200">
      <Heading size="medium">Context Debugger</Heading>
      <Table>
        <Head>
          <Row>
            <Cell><Text content="Property" /></Cell>
            <Cell><Text content="Value" /></Cell>
          </Row>
        </Head>
        <Body>
          {debugData.map((item) => (
            <Row key={item.label}>
              <Cell><Text content={item.label} /></Cell>
              <Cell><Text content={item.value || 'N/A'} /></Cell>
            </Row>
          ))}
        </Body>
      </Table>
    </Box>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);