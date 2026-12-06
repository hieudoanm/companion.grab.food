//! MCP server for Grab Food Companion food, drink, snack, and schedule data.
//!
//! The implementation lives in `grab_food_cli::mcp` / `grab_food_cli::mcp_http` so both
//! the `grab-food mcp` subcommand and the standalone `grab-food-mcp` binary serve the
//! same tools. Re-exported here for existing `grab_food_mcp::` paths.

pub use grab_food_cli::mcp;
pub use grab_food_cli::mcp_http;
