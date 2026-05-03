const RESET  = '\x1b[0m';
const GREEN  = '\x1b[32m';
const YELLOW = '\x1b[33m';
const RED    = '\x1b[31m';
const CYAN   = '\x1b[36m';

export const log = {
  success: (msg: string) => console.log(`${GREEN}${msg}${RESET}`),
  warn:    (msg: string) => console.warn(`${YELLOW}${msg}${RESET}`),
  error:   (msg: string) => console.error(`${RED}${msg}${RESET}`),
  info:    (msg: string) => console.log(`${CYAN}${msg}${RESET}`),
};
