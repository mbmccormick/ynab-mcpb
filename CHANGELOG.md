# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- `create_scheduled_transaction` tool for creating scheduled transactions
- `update_scheduled_transaction` tool for updating scheduled transactions; unspecified fields keep their current values
- `delete_scheduled_transaction` tool for deleting scheduled transactions (marked with `destructiveHint`)

### Changed
- API requests use YNAB's `/plans` paths; tool names, parameters, and output are the same

### Fixed
- `delete_scheduled_transaction` confirms the scheduled transaction is gone, retries when YNAB reports a delete it didn't save, and returns an error if it still exists

## [1.1.2] - 2025-01-05

### Fixed
- Server crash on startup due to incorrect import in response-formatter.js
- Updated formatCurrency import to use MilliunitConverter class

## [1.1.1] - 2025-01-05

### Fixed
- **CRITICAL**: Reverted manifest schema from 0.3 back to 0.2 for Claude Desktop compatibility
- Claude Desktop v1.0.211 only supports manifest version 0.2 (0.3 support coming in future release)

## [1.1.0] - 2025-01-05

### Added
- Added `InputValidator` class for robust input validation
- Tool metadata annotations (`readOnlyHint`, `destructiveHint`) for MCP Directory compliance
- `MilliunitConverter` class for better code organization

### Changed
- **BREAKING**: Upgraded manifest schema from 0.2 to 0.3
- Updated to latest `@anthropic-ai/mcpb` package (2.0.1)
- Refactored server configuration to dynamically read version from package.json
- Improved logger consistency - removed inconsistent JSON.stringify usage
- Refactored currency conversion functions into `MilliunitConverter` class

### Fixed
- Consistent logging behavior across all log levels
- Server configuration version now auto-syncs with package.json
- Better code organization and maintainability

## [1.0.0] - 2024-10-27

### Added
- Initial release
- YNAB API integration
- 24 tools for complete budget management
- Support for budgets, accounts, categories, transactions, and payees
- Response formatters to handle large datasets efficiently
