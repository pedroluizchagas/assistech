package tenantprocessor

import (
	"context"

	"go.opentelemetry.io/collector/component"
	"go.opentelemetry.io/collector/consumer"
	"go.opentelemetry.io/collector/pdata/pcommon"
	"go.opentelemetry.io/collector/pdata/ptrace"
)

type tenantProcessor struct {
	nextConsumer consumer.Traces
	tenantHeader string
	defaultTenant string
}

func (tp *tenantProcessor) Capabilities() consumer.Capabilities {
	return consumer.Capabilities{MutatesData: true}
}

func (tp *tenantProcessor) ConsumeTraces(ctx context.Context, td ptrace.Traces) error {
	for i := 0; i < td.ResourceSpans().Len(); i++ {
		rs := td.ResourceSpans().At(i)
		attrs := rs.Resource().Attributes()
		
		// Extract tenant ID from headers or use default
		tenantID := tp.extractTenantID(attrs)
		if tenantID == "" {
			tenantID = tp.defaultTenant
		}
		
		// Add tenant ID to resource attributes
		attrs.PutStr("tenant.id", tenantID)
	}
	
	return tp.nextConsumer.ConsumeTraces(ctx, td)
}

func (tp *tenantProcessor) extractTenantID(attrs pcommon.Map) string {
	// Try to extract tenant ID from various sources
	if tenantID, exists := attrs.Get("x-tenant-id"); exists {
		return tenantID.Str()
	}
	
	if tenantID, exists := attrs.Get("tenant_id"); exists {
		return tenantID.Str()
	}
	
	// Check in span attributes
	// This is a simplified implementation
	return ""
}

// Factory for creating the processor
type factory struct{}

func (f *factory) Type() component.Type {
	return component.MustNewType("tenantprocessor")
}

func (f *factory) CreateDefaultConfig() component.Config {
	return &Config{
		TenantHeader:   "x-tenant-id",
		DefaultTenant:  "default",
	}
}

func (f *factory) CreateTracesProcessor(
	ctx context.Context,
	set component.ProcessorCreateSettings,
	cfg component.Config,
	nextConsumer consumer.Traces,
) (component.TracesProcessor, error) {
	config := cfg.(*Config)
	
	return &tenantProcessor{
		nextConsumer:  nextConsumer,
		tenantHeader:  config.TenantHeader,
		defaultTenant: config.DefaultTenant,
	}, nil
}

// Config holds configuration for the tenant processor
type Config struct {
	TenantHeader  string `mapstructure:"tenant_header"`
	DefaultTenant string `mapstructure:"default_tenant"`
}

// Register the processor
func init() {
	component.RegisterProcessorFactory(&factory{})
} 