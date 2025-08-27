use anchor_lang::prelude::*;

declare_id!("7uofSN9N1BD9G4hAeYNtVDztuSAqqAYspp5B3Jp75cVM");

#[program]
pub mod pyth_price_monitor {
    use super::*;

    /// Initialize a new price monitor for a specific asset
    pub fn initialize_monitor(
        ctx: Context<InitializeMonitor>,
        asset_symbol: String,
        alert_threshold_high: Option<f64>,
        alert_threshold_low: Option<f64>,
    ) -> Result<()> {
        let monitor = &mut ctx.accounts.monitor;
        
        monitor.owner = ctx.accounts.owner.key();
        monitor.asset_symbol = asset_symbol;
        monitor.alert_threshold_high = alert_threshold_high.map(|t| (t * 100.0) as i64);
        monitor.alert_threshold_low = alert_threshold_low.map(|t| (t * 100.0) as i64);
        monitor.is_active = true;
        monitor.created_at = Clock::get()?.unix_timestamp;
        monitor.last_updated = 0;
        monitor.current_price = 0;
        monitor.price_change_24h = 0;
        monitor.total_alerts = 0;
        
        msg!("Price monitor initialized for asset: {}", monitor.asset_symbol);
        Ok(())
    }

    /// Update price monitor with manual price data
    pub fn update_price(
        ctx: Context<UpdatePrice>,
        new_price: i64,
        confidence: u64,
    ) -> Result<()> {
        let monitor = &mut ctx.accounts.monitor;
        
        // Calculate price change
        let price_change = if monitor.current_price > 0 {
            new_price - monitor.current_price
        } else {
            0
        };
        
        // Update monitor data
        monitor.last_updated = Clock::get()?.unix_timestamp;
        monitor.current_price = new_price;
        monitor.price_change_24h = price_change;
        
        // Check for alerts
        let mut alert_triggered = false;
        
        if let Some(threshold_high) = monitor.alert_threshold_high {
            if new_price > threshold_high {
                monitor.total_alerts += 1;
                alert_triggered = true;
                msg!("🚨 HIGH PRICE ALERT: {} is above threshold!", monitor.asset_symbol);
            }
        }
        
        if let Some(threshold_low) = monitor.alert_threshold_low {
            if new_price < threshold_low {
                monitor.total_alerts += 1;
                alert_triggered = true;
                msg!("🚨 LOW PRICE ALERT: {} is below threshold!", monitor.asset_symbol);
            }
        }
        
        if alert_triggered {
            msg!("Alert triggered for {} at price: {}", monitor.asset_symbol, new_price);
        }
        
        msg!("Price updated for {}: {} (confidence: {})", 
             monitor.asset_symbol, new_price, confidence);
        
        Ok(())
    }

    /// Set alert thresholds for the monitor
    pub fn set_alert_thresholds(
        ctx: Context<SetAlertThresholds>,
        threshold_high: Option<f64>,
        threshold_low: Option<f64>,
    ) -> Result<()> {
        let monitor = &mut ctx.accounts.monitor;
        
        // Only owner can modify thresholds
        require!(monitor.owner == ctx.accounts.owner.key(), PythPriceMonitorError::Unauthorized);
        
        if let Some(high) = threshold_high {
            monitor.alert_threshold_high = Some((high * 100.0) as i64);
        }
        
        if let Some(low) = threshold_low {
            monitor.alert_threshold_low = Some((low * 100.0) as i64);
        }
        
        msg!("Alert thresholds updated for {}", monitor.asset_symbol);
        Ok(())
    }

    /// Toggle monitor active status
    pub fn toggle_monitor(ctx: Context<ToggleMonitor>) -> Result<()> {
        let monitor = &mut ctx.accounts.monitor;
        
        // Only owner can toggle
        require!(monitor.owner == ctx.accounts.owner.key(), PythPriceMonitorError::Unauthorized);
        
        monitor.is_active = !monitor.is_active;
        
        let status = if monitor.is_active { "activated" } else { "deactivated" };
        msg!("Monitor for {} has been {}", monitor.asset_symbol, status);
        
        Ok(())
    }

    /// Close and remove a price monitor
    pub fn close_monitor(ctx: Context<CloseMonitor>, asset_symbol: String) -> Result<()> {
        let monitor = &mut ctx.accounts.monitor;
        
        // Only owner can close the monitor
        require!(monitor.owner == ctx.accounts.owner.key(), PythPriceMonitorError::Unauthorized);
        
        // Verify asset symbol matches
        require!(monitor.asset_symbol == asset_symbol, PythPriceMonitorError::AssetMismatch);
        
        msg!("Closing price monitor for asset: {}", asset_symbol);
        
        // The account will be closed automatically due to the close = owner constraint
        // This will return the rent to the owner and mark the account as closed
        // The account data will be zeroed out and the account will be marked as closed
        
        Ok(())
    }

    /// Get current price data for a specific asset
    pub fn get_price_data(ctx: Context<GetPriceData>) -> Result<()> {
        let monitor = &ctx.accounts.monitor;
        
        msg!("=== Price Data for {} ===", monitor.asset_symbol);
        msg!("Current Price: {}", monitor.current_price);
        msg!("24h Change: {}", monitor.price_change_24h);
        msg!("Last Updated: {}", monitor.last_updated);
        msg!("Total Alerts: {}", monitor.total_alerts);
        msg!("Status: {}", if monitor.is_active { "Active" } else { "Inactive" });
        
        Ok(())
    }

    /// Get monitor info for a specific asset
    pub fn get_monitor_info(ctx: Context<GetMonitorInfo>, asset_symbol: String) -> Result<()> {
        let monitor = &ctx.accounts.monitor;
        
        msg!("=== Monitor Info for {} ===", asset_symbol);
        msg!("Owner: {}", monitor.owner);
        msg!("Asset: {}", monitor.asset_symbol);
        msg!("High Threshold: {}", monitor.alert_threshold_high.unwrap_or(0));
        msg!("Low Threshold: {}", monitor.alert_threshold_low.unwrap_or(0));
        msg!("Active: {}", monitor.is_active);
        msg!("Created: {}", monitor.created_at);
        msg!("Last Updated: {}", monitor.last_updated);
        msg!("Current Price: {}", monitor.current_price);
        msg!("24h Change: {}", monitor.price_change_24h);
        msg!("Total Alerts: {}", monitor.total_alerts);
        
        Ok(())
    }

    /// Check if a monitor exists for a specific asset and owner
    pub fn check_monitor_exists(ctx: Context<CheckMonitorExists>, asset_symbol: String) -> Result<()> {
        let monitor = &ctx.accounts.monitor;
        
        // Verify asset symbol matches
        require!(monitor.asset_symbol == asset_symbol, PythPriceMonitorError::AssetMismatch);
        
        msg!("Monitor exists for asset: {} (Owner: {})", asset_symbol, monitor.owner);
        
        Ok(())
    }
}

#[derive(Accounts)]
#[instruction(asset_symbol: String)]
pub struct InitializeMonitor<'info> {
    #[account(
        init,
        payer = owner,
        space = 8 + PriceMonitor::INIT_SPACE,
        seeds = [b"price_monitor", owner.key().as_ref(), asset_symbol.as_bytes()],
        bump
    )]
    pub monitor: Account<'info, PriceMonitor>,
    
    #[account(mut)]
    pub owner: Signer<'info>,
    
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct UpdatePrice<'info> {
    #[account(
        mut,
        seeds = [b"price_monitor", owner.key().as_ref(), monitor.asset_symbol.as_bytes()],
        bump,
        has_one = owner
    )]
    pub monitor: Account<'info, PriceMonitor>,
    
    pub owner: Signer<'info>,
}

#[derive(Accounts)]
pub struct SetAlertThresholds<'info> {
    #[account(
        mut,
        seeds = [b"price_monitor", owner.key().as_ref(), monitor.asset_symbol.as_bytes()],
        bump,
        has_one = owner
    )]
    pub monitor: Account<'info, PriceMonitor>,
    
    pub owner: Signer<'info>,
}

#[derive(Accounts)]
pub struct ToggleMonitor<'info> {
    #[account(
        mut,
        seeds = [b"price_monitor", owner.key().as_ref(), monitor.asset_symbol.as_bytes()],
        bump,
        has_one = owner
    )]
    pub monitor: Account<'info, PriceMonitor>,
    
    pub owner: Signer<'info>,
}

#[derive(Accounts)]
#[instruction(asset_symbol: String)]
pub struct CloseMonitor<'info> {
    #[account(
        mut,
        seeds = [b"price_monitor", owner.key().as_ref(), asset_symbol.as_bytes()],
        bump,
        has_one = owner,
        close = owner
    )]
    pub monitor: Account<'info, PriceMonitor>,
    
    #[account(mut)]
    pub owner: Signer<'info>,
}

#[derive(Accounts)]
pub struct GetPriceData<'info> {
    #[account(
        seeds = [b"price_monitor", owner.key().as_ref(), monitor.asset_symbol.as_bytes()],
        bump,
        has_one = owner
    )]
    pub monitor: Account<'info, PriceMonitor>,
    
    pub owner: Signer<'info>,
}

#[derive(Accounts)]
#[instruction(asset_symbol: String)]
pub struct GetMonitorInfo<'info> {
    #[account(
        seeds = [b"price_monitor", owner.key().as_ref(), asset_symbol.as_bytes()],
        bump,
        has_one = owner
    )]
    pub monitor: Account<'info, PriceMonitor>,
    
    pub owner: Signer<'info>,
}

#[derive(Accounts)]
#[instruction(asset_symbol: String)]
pub struct CheckMonitorExists<'info> {
    #[account(
        seeds = [b"price_monitor", owner.key().as_ref(), asset_symbol.as_bytes()],
        bump,
        has_one = owner
    )]
    pub monitor: Account<'info, PriceMonitor>,
    
    pub owner: Signer<'info>,
}

#[account]
#[derive(InitSpace)]
pub struct PriceMonitor {
    pub owner: Pubkey,                    // 32 bytes
    #[max_len(20)]
    pub asset_symbol: String,             // 4 + 20 bytes
    pub alert_threshold_high: Option<i64>, // 1 + 8 bytes
    pub alert_threshold_low: Option<i64>,  // 1 + 8 bytes
    pub is_active: bool,                  // 1 byte
    pub created_at: i64,                  // 8 bytes
    pub last_updated: i64,                // 8 bytes
    pub current_price: i64,               // 8 bytes
    pub price_change_24h: i64,            // 8 bytes
    pub total_alerts: u32,                // 4 bytes
}

impl PriceMonitor {
    pub const INIT_SPACE: usize = 32 + 4 + 20 + 1 + 8 + 1 + 8 + 1 + 8 + 8 + 8 + 8 + 4;
}

#[error_code]
pub enum PythPriceMonitorError {
    #[msg("Asset symbol mismatch")]
    AssetMismatch,
    #[msg("Unauthorized operation")]
    Unauthorized,
    #[msg("Invalid price data")]
    InvalidPriceData,
}
