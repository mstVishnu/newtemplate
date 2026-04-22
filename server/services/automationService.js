import AutomationRule from '../models/AutomationRule.js';

/**
 * Core engine for executing automation rules.
 */
export const processTrigger = async (triggerType, contextData) => {
    console.log(`[Automation Engine] Triggered: ${triggerType}`);
    
    try {
        // 1. Find all active rules for this trigger
        const rules = await AutomationRule.find({ 
            trigger: triggerType, 
            status: 'active' 
        });

        if (rules.length === 0) {
            console.log(`[Automation Engine] No active rules for ${triggerType}`);
            return;
        }

        console.log(`[Automation Engine] Found ${rules.length} active rules.`);

        for (const rule of rules) {
            // 2. Check Conditions (Simplified for now - matches ANY/ALL lead properties)
            const conditionsPass = await checkConditions(rule.conditions, contextData);
            
            if (conditionsPass) {
                console.log(`[Automation Engine] Executing rule: ${rule.name}`);
                // 3. Execute Actions sequentially
                await executeActions(rule.actions, contextData);
            }
        }
    } catch (error) {
        console.error('[Automation Engine] Error:', error);
    }
};

/**
 * Validates if the context data meets the rule's conditions.
 */
const checkConditions = async (conditions, data) => {
    if (!conditions || conditions.length === 0) return true;

    // For now, implement simple "AND" logic
    for (const condition of conditions) {
        const { field, operator, value } = condition;
        const leadValue = data[field.toLowerCase().replace(' ', '_')]; // e.g. "Lead Tags" -> "lead_tags"

        // Basic match logic
        if (operator === 'Has Tag' || operator === 'Contains') {
            if (!leadValue || !leadValue.includes(value)) return false;
        } else if (operator === 'Equals' || operator === 'Is') {
            if (leadValue != value) return false;
        }
    }
    return true;
};

/**
 * Executes a sequence of actions.
 */
const executeActions = async (actions, data) => {
    for (const action of actions) {
        console.log(`[Automation Engine] Performing action: ${action.type}`);
        
        // Mocking execution logic for different action types
        switch (action.type) {
            case 'send_message':
                console.log(` >> Sending WhatsApp Template: ${action.value} to ${data.phone_number}`);
                // INTEGRATION POINT: Call WhatsApp API here
                break;
            case 'move_lead_stage':
                const stageId = parseInt(action.value) || 1;
                console.log(` >> Moving Lead to Stage: ${stageId}`);
                // In a real system, you'd use a task queue like BullMQ
                break;
            case 'add_tag':
                console.log(` >> Adding Tag: ${action.value} to Lead`);
                break;
            default:
                console.log(` >> Unknown action type: ${action.type}`);
        }
    }
};
